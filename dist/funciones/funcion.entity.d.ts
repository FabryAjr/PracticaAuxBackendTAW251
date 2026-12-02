import { BaseEntity } from '../common/base.entity';
import { Sala } from '../salas/sala.entity';
import { Pelicula } from '../peliculas/pelicula.entity';
import { Boleto } from '../boletos/boleto.entity';
export declare class Funcion extends BaseEntity {
    idFuncion: number;
    idSala: number;
    idPelicula: number;
    sala: Sala;
    pelicula: Pelicula;
    fechaHora: Date;
    precio: string;
    boletos: Boleto[];
}
