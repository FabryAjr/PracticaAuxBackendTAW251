import { Entity, PrimaryGeneratedColumn, Column, ManyToMany } from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Pelicula } from '../peliculas/pelicula.entity';

@Entity('genero')
export class Genero extends BaseEntity {
  @PrimaryGeneratedColumn()
  idGenero: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'text' })
  descripcion: string;

  @ManyToMany(() => Pelicula, (pelicula) => pelicula.generos)
  peliculas: Pelicula[];
}
