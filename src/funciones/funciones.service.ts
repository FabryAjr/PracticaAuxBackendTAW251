
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Funcion } from './funcion.entity';
import { Sala } from '../salas/sala.entity';
import { Pelicula } from '../peliculas/pelicula.entity';

import { CreateFuncionDto } from './dto/create-funcion.dto';
import { UpdateFuncionDto } from './dto/update-funcion.dto';

@Injectable()
export class FuncionesService {
  constructor(
    @InjectRepository(Funcion)
    private readonly repo: Repository<Funcion>,

    @InjectRepository(Sala)
    private readonly salas: Repository<Sala>,

    @InjectRepository(Pelicula)
    private readonly peliculas: Repository<Pelicula>,
  ) {}

  findAll() {
    return this.repo.find({
      relations: { sala: true, pelicula: true },
    });
  }

  async findOne(id: number) {
    const item = await this.repo.findOne({
      where: { idFuncion: id },
      relations: {
        sala: true,
        pelicula: true,
        boletos: true,
      },
    });

    if (!item) {
      throw new NotFoundException(
        `La función con id ${id} no existe`,
      );
    }

    return item;
  }

  private async validarReferencias(dto: Partial<CreateFuncionDto>) {
    if (
      dto.idSala !== undefined &&
      !await this.salas.findOne({
        where: { idSala: dto.idSala },
      })
    ) {
      throw new NotFoundException(
        `La sala con id ${dto.idSala} no existe`,
      );
    }

    if (
      dto.idPelicula !== undefined &&
      !await this.peliculas.findOne({
        where: { idPelicula: dto.idPelicula },
      })
    ) {
      throw new NotFoundException(
        `La película con id ${dto.idPelicula} no existe`,
      );
    }
  }

  async create(dto: CreateFuncionDto) {
    await this.validarReferencias(dto);

    const sala = await this.salas.findOne({
      where: { idSala: dto.idSala },
    });

    const pelicula = await this.peliculas.findOne({
      where: { idPelicula: dto.idPelicula },
    });

    const funcion = this.repo.create({
      ...dto,
      fechaHora: new Date(dto.fechaHora),
      precio: dto.precio.toFixed(2),
      sala: sala!,
      pelicula: pelicula!,
    });

    return this.repo.save(funcion);
  }

  async update(id: number, dto: UpdateFuncionDto) {
    const item = await this.findOne(id);

    await this.validarReferencias(dto);

    if (dto.fechaHora !== undefined) {
      item.fechaHora = new Date(dto.fechaHora);
    }

    if (dto.precio !== undefined) {
      item.precio = dto.precio.toFixed(2);
    }

    if (dto.idSala !== undefined) {
      const sala = await this.salas.findOne({
        where: { idSala: dto.idSala },
      });

      item.sala = sala!;
      item.idSala = dto.idSala;
    }

    if (dto.idPelicula !== undefined) {
      const pelicula = await this.peliculas.findOne({
        where: { idPelicula: dto.idPelicula },
      });

      item.pelicula = pelicula!;
      item.idPelicula = dto.idPelicula;
    }

    return this.repo.save(item);
  }

  async remove(id: number) {
    await this.findOne(id);

    await this.repo.softDelete(id);

    return {
      mensaje: 'Función eliminada correctamente',
    };
  }
}

