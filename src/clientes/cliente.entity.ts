import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '../common/base.entity';
import { Boleto } from '../boletos/boleto.entity';

@Entity('cliente')
export class Cliente extends BaseEntity {
  @PrimaryGeneratedColumn()
  idCliente: number;

  @Column({ type: 'varchar', length: 100 })
  nombres: string;

  @Column({ type: 'varchar', length: 100 })
  paterno: string;

  @Column({ type: 'varchar', length: 100 })
  materno: string;

  @Column({ type: 'varchar', length: 180, unique: true })
  email: string;

  @OneToMany(() => Boleto, (boleto) => boleto.cliente)
  boletos: Boleto[];
}
