import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Funcion } from './funcion.entity';
import { Sala } from '../salas/sala.entity';
import { Pelicula } from '../peliculas/pelicula.entity';
import { FuncionesService } from './funciones.service';
import { FuncionesController } from './funciones.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Funcion, Sala, Pelicula])],
  controllers: [FuncionesController],
  providers: [FuncionesService],
})
export class FuncionesModule {}
