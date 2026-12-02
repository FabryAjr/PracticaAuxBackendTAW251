import { BaseEntity } from '../common/base.entity';
import { Boleto } from '../boletos/boleto.entity';
export declare class Cliente extends BaseEntity {
    idCliente: number;
    nombres: string;
    paterno: string;
    materno: string;
    email: string;
    boletos: Boleto[];
}
