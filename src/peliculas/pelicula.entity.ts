import {
  Entity, PrimaryGeneratedColumn, Column, ManyToMany, JoinTable, OneToMany,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Genero } from '../generos/genero.entity';
import { Funcion } from '../funciones/funcion.entity';

@Entity('pelicula')
export class Pelicula extends BaseEntity {
  @PrimaryGeneratedColumn()
  idPelicula: number;

  @Column({ type: 'varchar', length: 180 })
  titulo: string;

  @Column({ type: 'text' })
  sinopsis: string;

  @Column({ type: 'int' })
  duracionMin: number;

  @Column({ type: 'varchar', length: 10 })
  clasificacion: string;

  @ManyToMany(() => Genero, (genero) => genero.peliculas)
  @JoinTable({
    name: 'pelicula_genero',
    joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' },
    inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' },
  })
  generos: Genero[];

  @OneToMany(() => Funcion, (funcion) => funcion.pelicula)
  funciones: Funcion[];
}
