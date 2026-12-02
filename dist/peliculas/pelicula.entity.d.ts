import { BaseEntity } from '../common/base.entity';
import { Genero } from '../generos/genero.entity';
import { Funcion } from '../funciones/funcion.entity';
export declare class Pelicula extends BaseEntity {
    idPelicula: number;
    titulo: string;
    sinopsis: string;
    duracionMin: number;
    clasificacion: string;
    generos: Genero[];
    funciones: Funcion[];
}
