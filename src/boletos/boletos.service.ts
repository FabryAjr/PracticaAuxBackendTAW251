import { BadRequestException, Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectDataSource, InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Boleto } from './boleto.entity';
import { Funcion } from '../funciones/funcion.entity';
import { Cliente } from '../clientes/cliente.entity';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';

@Injectable()
export class BoletosService {
  constructor(
    @InjectRepository(Boleto) private readonly repo: Repository<Boleto>,
    @InjectDataSource() private readonly dataSource: DataSource,
  ) {}

  findAll() { return this.repo.find({ relations: { funcion: true, cliente: true } }); }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { idBoleto: id },
      relations: { funcion: true, cliente: true },
    });
    if (!item) throw new NotFoundException(`El boleto con id ${id} no existe`);
    return item;
  }

  async create(dto: CreateBoletoDto) {
    return this.dataSource.transaction(async (manager) => {
      const funcion = await manager.getRepository(Funcion).findOne({
        where: { idFuncion: dto.idFuncion },
        relations: { sala: true },
        lock: { mode: 'pessimistic_write' },
      });
      if (!funcion) throw new NotFoundException(`La función con id ${dto.idFuncion} no existe`);

      const cliente = await manager.getRepository(Cliente).findOne({ where: { idCliente: dto.idCliente } });
      if (!cliente) throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);

      await this.validarAsiento(manager, dto.idFuncion, dto.numeroAsiento, funcion.sala.capacidad);
      const boleto = manager.getRepository(Boleto).create({
        ...dto,
        precioPagado: dto.precioPagado !== undefined ? dto.precioPagado.toFixed(2) : funcion.precio,
      });
      try {
        return await manager.getRepository(Boleto).save(boleto);
      } catch (error) {
        if ((error as any)?.driverError?.code === '23505')
          throw new ConflictException(`El asiento ${dto.numeroAsiento} ya está ocupado para esta función`);
        throw error;
      }
    });
  }

  private async validarAsiento(manager: any, idFuncion: number, asiento: number, capacidad: number, excluirId?: number) {
    if (asiento < 1 || asiento > capacidad)
      throw new BadRequestException(`El número de asiento debe estar entre 1 y ${capacidad}`);

    const query = manager.getRepository(Boleto).createQueryBuilder('boleto')
      .where('boleto.idFuncion = :idFuncion', { idFuncion })
      .andWhere('boleto.numeroAsiento = :asiento', { asiento });
    if (excluirId) query.andWhere('boleto.idBoleto != :excluirId', { excluirId });
    const ocupado = await query.getOne();
    if (ocupado)
      throw new BadRequestException(`El asiento ${asiento} ya está ocupado para esta función`);
  }

  async update(id: number, dto: UpdateBoletoDto) {
    return this.dataSource.transaction(async (manager) => {
      const boletoRepo = manager.getRepository(Boleto);
      const boleto = await boletoRepo.findOne({ where: { idBoleto: id } });
      if (!boleto) throw new NotFoundException(`El boleto con id ${id} no existe`);

      const idFuncion = dto.idFuncion ?? boleto.idFuncion;
      const numeroAsiento = dto.numeroAsiento ?? boleto.numeroAsiento;
      const funcion = await manager.getRepository(Funcion).findOne({
        where: { idFuncion },
        relations: { sala: true },
        lock: { mode: 'pessimistic_write' },
      });
      if (!funcion) throw new NotFoundException(`La función con id ${idFuncion} no existe`);

      if (dto.idCliente !== undefined) {
        const cliente = await manager.getRepository(Cliente).findOne({ where: { idCliente: dto.idCliente } });
        if (!cliente) throw new NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
      }

      await this.validarAsiento(manager, idFuncion, numeroAsiento, funcion.sala.capacidad, id);
      Object.assign(boleto, dto);
      if (dto.precioPagado !== undefined) boleto.precioPagado = dto.precioPagado.toFixed(2);
      boleto.idFuncion = idFuncion;
      boleto.numeroAsiento = numeroAsiento;
      if (dto.precioPagado === undefined && dto.idFuncion !== undefined)
        boleto.precioPagado = funcion.precio;
      try {
        return await boletoRepo.save(boleto);
      } catch (error) {
        if ((error as any)?.driverError?.code === '23505')
          throw new ConflictException(`El asiento ${numeroAsiento} ya está ocupado para esta función`);
        throw error;
      }
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repo.softDelete(id);
    return { mensaje: 'Boleto anulado correctamente' };
  }
}
