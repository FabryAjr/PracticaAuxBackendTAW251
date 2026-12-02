import { Repository } from 'typeorm';
import { Funcion } from './funcion.entity';
import { Sala } from '../salas/sala.entity';
import { Pelicula } from '../peliculas/pelicula.entity';
import { CreateFuncionDto } from './dto/create-funcion.dto';
import { UpdateFuncionDto } from './dto/update-funcion.dto';
export declare class FuncionesService {
    private readonly repo;
    private readonly salas;
    private readonly peliculas;
    constructor(repo: Repository<Funcion>, salas: Repository<Sala>, peliculas: Repository<Pelicula>);
    findAll(): Promise<Funcion[]>;
    findOne(id: number): Promise<Funcion>;
    private validarReferencias;
    create(dto: CreateFuncionDto): Promise<Funcion>;
    update(id: number, dto: UpdateFuncionDto): Promise<Funcion>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
