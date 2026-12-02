import { SalasService } from './salas.service';
import { CreateSalaDto } from './dto/create-sala.dto';
import { UpdateSalaDto } from './dto/update-sala.dto';
export declare class SalasController {
    private readonly service;
    constructor(service: SalasService);
    findAll(): Promise<import("./sala.entity").Sala[]>;
    findOne(id: number): Promise<import("./sala.entity").Sala>;
    create(dto: CreateSalaDto): Promise<import("./sala.entity").Sala>;
    update(id: number, dto: UpdateSalaDto): Promise<import("./sala.entity").Sala>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
