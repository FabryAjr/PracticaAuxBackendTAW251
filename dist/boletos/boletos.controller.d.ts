import { BoletosService } from './boletos.service';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';
export declare class BoletosController {
    private readonly service;
    constructor(service: BoletosService);
    findAll(): Promise<import("./boleto.entity").Boleto[]>;
    findOne(id: number): Promise<import("./boleto.entity").Boleto>;
    create(dto: CreateBoletoDto): Promise<import("./boleto.entity").Boleto>;
    update(id: number, dto: UpdateBoletoDto): Promise<import("./boleto.entity").Boleto>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
