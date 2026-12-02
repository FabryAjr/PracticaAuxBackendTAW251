import { Repository } from 'typeorm';
import { Sala } from './sala.entity';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
export declare class SalasService {
    private readonly repo;
    constructor(repo: Repository<Sala>);
    findAll(): Promise<Sala[]>;
    findOne(id: number): Promise<Sala>;
    create(dto: CreateSalaDto): Promise<Sala>;
    update(id: number, dto: UpdateSalaDto): Promise<Sala>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
