import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany, JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Sala } from '../salas/sala.entity';
import { Pelicula } from '../peliculas/pelicula.entity';
import { Boleto } from '../boletos/boleto.entity';

@Entity('funcion')
export class Funcion extends BaseEntity {
  @PrimaryGeneratedColumn()
  idFuncion: number;

  @Column({ type: 'int' })
  idSala: number;

  @Column({ type: 'int' })
  idPelicula: number;

  @ManyToOne(() => Sala, (sala) => sala.funciones, { nullable: false })
  @JoinColumn({ name: 'idSala' })
  sala: Sala;

  @ManyToOne(() => Pelicula, (pelicula) => pelicula.funciones, { nullable: false })
  @JoinColumn({ name: 'idPelicula' })
  pelicula: Pelicula;

  @Column({ type: 'timestamp' })
  fechaHora: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: string;

  @OneToMany(() => Boleto, (boleto) => boleto.funcion)
  boletos: Boleto[];
}
