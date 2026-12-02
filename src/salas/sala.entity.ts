import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Funcion } from '../funciones/funcion.entity';

@Entity('sala')
export class Sala extends BaseEntity {
  @PrimaryGeneratedColumn()
  idSala: number;

  @Column({ type: 'varchar', length: 100 })
  nombre: string;

  @Column({ type: 'int' })
  capacidad: number;

  @Column({ type: 'varchar', length: 10 })
  tipo: string;

  @OneToMany(() => Funcion, (funcion) => funcion.sala)
  funciones: Funcion[];
}
