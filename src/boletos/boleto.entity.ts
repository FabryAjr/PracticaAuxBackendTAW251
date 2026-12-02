import {
  Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, Index,
} from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Funcion } from '../funciones/funcion.entity';
import { Cliente } from '../clientes/cliente.entity';

@Entity('boleto')
@Index('UQ_boleto_funcion_asiento_activo', ['idFuncion', 'numeroAsiento'], {
  unique: true,
  where: '"eliminadoEn" IS NULL',
})
export class Boleto extends BaseEntity {
  @PrimaryGeneratedColumn()
  idBoleto: number;

  @Column({ type: 'int' })
  idFuncion: number;

  @Column({ type: 'int' })
  idCliente: number;

  @ManyToOne(() => Funcion, (funcion) => funcion.boletos, { nullable: false })
  @JoinColumn({ name: 'idFuncion' })
  funcion: Funcion;

  @ManyToOne(() => Cliente, (cliente) => cliente.boletos, { nullable: false })
  @JoinColumn({ name: 'idCliente' })
  cliente: Cliente;

  @Column({ type: 'int' })
  numeroAsiento: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precioPagado: string;
}
