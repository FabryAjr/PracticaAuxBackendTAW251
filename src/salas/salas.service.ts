import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Sala } from './sala.entity';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';

@Injectable()
export class SalasService {
  constructor(@InjectRepository(Sala) private readonly repo: Repository<Sala>) {}

  findAll() { return this.repo.find(); }

  async findOne(id: number) {
    const item = await this.repo.findOne({ where: { idSala: id } as any, relations: { funciones: true } });
    if (!item) throw new NotFoundException(`Sala con id ${id} no existe`);
    return item;
  }

  async create(dto: CreateSalaDto) {
    try { return await this.repo.save(this.repo.create(dto)); }
    catch (error) {
      if (error instanceof QueryFailedError && (error as any).driverError?.code === '23505')
        throw new ConflictException('Ya existe un registro con esos datos únicos');
      throw error;
    }
  }

  async update(id: number, dto: UpdateSalaDto) {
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
    await this.repo.softDelete({ idSala: id } as any);
    return { mensaje: 'Sala eliminado correctamente' };
  }
}
