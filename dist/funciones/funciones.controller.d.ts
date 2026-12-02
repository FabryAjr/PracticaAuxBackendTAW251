import { FuncionesService } from './funciones.service';
import { CreateFuncionDto } from './dto/create-funcion.dto';
import { UpdateFuncionDto } from './dto/update-funcion.dto';
export declare class FuncionesController {
    private readonly service;
    constructor(service: FuncionesService);
    findAll(): Promise<import("./funcion.entity").Funcion[]>;
    findOne(id: number): Promise<import("./funcion.entity").Funcion>;
    create(dto: CreateFuncionDto): Promise<import("./funcion.entity").Funcion>;
    update(id: number, dto: UpdateFuncionDto): Promise<import("./funcion.entity").Funcion>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
