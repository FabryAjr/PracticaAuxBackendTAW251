import { Repository } from 'typeorm';
import { Pelicula } from './pelicula.entity';
import { Genero } from '../generos/genero.entity';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
export declare class PeliculasService {
    private readonly peliculas;
    private readonly generos;
    constructor(peliculas: Repository<Pelicula>, generos: Repository<Genero>);
    findAll(): Promise<Pelicula[]>;
    findOne(id: number): Promise<Pelicula>;
    private obtenerGeneros;
    create(dto: CreatePeliculaDto): Promise<Pelicula>;
    update(id: number, dto: UpdatePeliculaDto): Promise<Pelicula>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
    asignarGeneros(id: number, idGeneros: number[]): Promise<Pelicula>;
    quitarGenero(id: number, idGenero: number): Promise<Pelicula>;
}
