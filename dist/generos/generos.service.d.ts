import { Repository } from 'typeorm';
import { Genero } from './genero.entity';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';
export declare class GenerosService {
    private readonly repo;
    constructor(repo: Repository<Genero>);
    findAll(): Promise<Genero[]>;
    findOne(id: number): Promise<Genero>;
    create(dto: CreateGeneroDto): Promise<Genero>;
    update(id: number, dto: UpdateGeneroDto): Promise<Genero>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
