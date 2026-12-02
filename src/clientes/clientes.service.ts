import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Cliente } from './cliente.entity';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

@Injectable()
export class ClientesService {
  constructor(@InjectRepository(Cliente) private readonly repo: Repository<Cliente>) {}

  findAll() { return this.repo.find(); }

  async findOne(id: number) {
    const item = await this.repo.findOne({ where: { idCliente: id } as any, relations: { boletos: { funcion: true } } });
    if (!item) throw new NotFoundException(`Cliente con id ${id} no existe`);
    return item;
  }

  async create(dto: CreateClienteDto) {
    try { return await this.repo.save(this.repo.create(dto)); }
    catch (error) {
      if (error instanceof QueryFailedError && (error as any).driverError?.code === '23505')
        throw new ConflictException('Ya existe un registro con esos datos únicos');
      throw error;
    }
  }

  async update(id: number, dto: UpdateClienteDto) {
    const item = await this.findOne(id);
    Object.assign(item, dto);
    try { return await this.repo.save(item); }
    catch (error) {
      if (error instanceof QueryFailedError && (error as any).driverError?.code === '23505')
        throw new ConflictException('Ya existe un registro con esos datos únicos');
      throw error;
    }
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.repo.softDelete({ idCliente: id } as any);
    return { mensaje: 'Cliente eliminado correctamente' };
  }
}
