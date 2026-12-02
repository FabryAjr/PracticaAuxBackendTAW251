import { BaseEntity } from '../common/base.entity';
import { Funcion } from '../funciones/funcion.entity';
export declare class Sala extends BaseEntity {
    idSala: number;
    nombre: string;
    capacidad: number;
    tipo: string;
    funciones: Funcion[];
}
