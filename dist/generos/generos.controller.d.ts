import { GenerosService } from './generos.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
export declare class GenerosController {
    private readonly service;
    constructor(service: GenerosService);
    findAll(): Promise<import("./genero.entity").Genero[]>;
    findOne(id: number): Promise<import("./genero.entity").Genero>;
    create(dto: CreateGeneroDto): Promise<import("./genero.entity").Genero>;
    update(id: number, dto: UpdateGeneroDto): Promise<import("./genero.entity").Genero>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
