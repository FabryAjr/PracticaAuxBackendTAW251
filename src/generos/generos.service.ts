import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import { Genero } from './genero.entity';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@Injectable()
export class GenerosService {
  constructor(@InjectRepository(Genero) private readonly repo: Repository<Genero>) {}

  findAll() { return this.repo.find(); }

  async findOne(id: number) {
    const item = await this.repo.findOne({ where: { idGenero: id } as any, relations: { peliculas: true } });
    if (!item) throw new NotFoundException(`Genero con id ${id} no existe`);
    return item;
  }

  async create(dto: CreateGeneroDto) {
    try { return await this.repo.save(this.repo.create(dto)); }
    catch (error) {
      if (error instanceof QueryFailedError && (error as any).driverError?.code === '23505')
        throw new ConflictException('Ya existe un registro con esos datos únicos');
      throw error;
    }
  }

  async update(id: number, dto: UpdateGeneroDto) {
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
    await this.repo.softDelete({ idGenero: id } as any);
    return { mensaje: 'Genero eliminado correctamente' };
  }
}
