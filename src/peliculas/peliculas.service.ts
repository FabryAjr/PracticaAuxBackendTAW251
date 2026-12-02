import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { Pelicula } from './pelicula.entity';
import { Genero } from '../generos/genero.entity';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';

@Injectable()
export class PeliculasService {
  constructor(
    @InjectRepository(Pelicula) private readonly peliculas: Repository<Pelicula>,
    @InjectRepository(Genero) private readonly generos: Repository<Genero>,
  ) {}

  findAll() {
    return this.peliculas.find({ relations: { generos: true } });
  }

  async findOne(id: number) {
    const pelicula = await this.peliculas.findOne({
      where: { idPelicula: id },
      relations: { generos: true, funciones: true },
    });
    if (!pelicula) throw new NotFoundException(`La película con id ${id} no existe`);
    return pelicula;
  }

  private async obtenerGeneros(ids: number[]) {
    if (!ids?.length) return [];
    const generos = await this.generos.find({ where: { idGenero: In(ids) } });
    const faltantes = ids.filter((id) => !generos.some((g) => g.idGenero === id));
    if (faltantes.length) throw new NotFoundException(`El género con id ${faltantes[0]} no existe`);
    return generos;
  }

  async create(dto: CreatePeliculaDto) {
    const { idGeneros, ...datos } = dto;
    const pelicula = this.peliculas.create(datos);
    if (idGeneros) pelicula.generos = await this.obtenerGeneros(idGeneros);
    return this.peliculas.save(pelicula);
  }

  async update(id: number, dto: UpdatePeliculaDto) {
    const pelicula = await this.findOne(id);
    Object.assign(pelicula, dto);
    return this.peliculas.save(pelicula);
  }

  async remove(id: number) {
    await this.findOne(id);
    await this.peliculas.softDelete(id);
    return { mensaje: 'Película eliminada correctamente' };
  }

  async asignarGeneros(id: number, idGeneros: number[]) {
    const pelicula = await this.findOne(id);
    const nuevos = await this.obtenerGeneros(idGeneros);
    const actuales = pelicula.generos || [];
    pelicula.generos = [...new Map([...actuales, ...nuevos].map(g => [g.idGenero, g])).values()];
    return this.peliculas.save(pelicula);
  }

  async quitarGenero(id: number, idGenero: number) {
    const pelicula = await this.findOne(id);
    const genero = await this.generos.findOne({ where: { idGenero } });
    if (!genero) throw new NotFoundException(`El género con id ${idGenero} no existe`);
    pelicula.generos = (pelicula.generos || []).filter(g => g.idGenero !== idGenero);
    return this.peliculas.save(pelicula);
  }
}
