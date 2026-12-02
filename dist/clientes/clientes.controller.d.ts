import { ClientesService } from './clientes.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
export declare class ClientesController {
    private readonly service;
    constructor(service: ClientesService);
    findAll(): Promise<import("./cliente.entity").Cliente[]>;
    findOne(id: number): Promise<import("./cliente.entity").Cliente>;
    create(dto: CreateClienteDto): Promise<import("./cliente.entity").Cliente>;
    update(id: number, dto: UpdateClienteDto): Promise<import("./cliente.entity").Cliente>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
