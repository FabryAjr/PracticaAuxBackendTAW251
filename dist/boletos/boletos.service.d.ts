import { DataSource, Repository } from 'typeorm';
import { Boleto } from './boleto.entity';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';
export declare class BoletosService {
    private readonly repo;
    private readonly dataSource;
    constructor(repo: Repository<Boleto>, dataSource: DataSource);
    findAll(): Promise<Boleto[]>;
    findOne(id: number): Promise<Boleto>;
    create(dto: CreateBoletoDto): Promise<Boleto>;
    private validarAsiento;
    update(id: number, dto: UpdateBoletoDto): Promise<Boleto>;
    remove(id: number): Promise<{
        mensaje: string;
    }>;
}
