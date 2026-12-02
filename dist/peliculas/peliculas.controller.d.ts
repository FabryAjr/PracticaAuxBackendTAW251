import { PeliculasService } from './peliculas.service';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
import { AsignarGenerosDto } from './dto/asignar-generos.dto';
export declare class PeliculasController {
    private readonly service;
    constructor(service: PeliculasService);
    findAll(): Promise<import("./pelicula.entity").Pelicula[]>;
    findOne(id: number): Promise<import("./pelicula.entity").Pelicula>;
    create(dto: CreatePeliculaDto): Promise<import("./pelicula.entity").Pelicula>;
    update(id: number, dto: UpdatePeliculaDto): Promise<import("./pelicula.entity").Pelicula>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
    asignar(id: number, dto: AsignarGenerosDto): Promise<import("./pelicula.entity").Pelicula>;
    quitar(id: number, idGenero: number): Promise<import("./pelicula.entity").Pelicula>;
}
