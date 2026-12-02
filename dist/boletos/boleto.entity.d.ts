import { BaseEntity } from '../common/base.entity';
import { Funcion } from '../funciones/funcion.entity';
import { Cliente } from '../clientes/cliente.entity';
export declare class Boleto extends BaseEntity {
    idBoleto: number;
    idFuncion: number;
    idCliente: number;
    funcion: Funcion;
    cliente: Cliente;
    numeroAsiento: number;
    precioPagado: string;
}
