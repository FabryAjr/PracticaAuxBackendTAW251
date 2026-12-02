import { BaseEntity } from '../common/base.entity';
import { Pelicula } from '../peliculas/pelicula.entity';
export declare class Genero extends BaseEntity {
    idGenero: number;
    nombre: string;
    descripcion: string;
    peliculas: Pelicula[];
}
