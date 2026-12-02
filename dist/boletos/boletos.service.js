"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BoletosService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const boleto_entity_1 = require("./boleto.entity");
const funcion_entity_1 = require("../funciones/funcion.entity");
const cliente_entity_1 = require("../clientes/cliente.entity");
let BoletosService = class BoletosService {
    constructor(repo, dataSource) {
        this.repo = repo;
        this.dataSource = dataSource;
    }
    findAll() { return this.repo.find({ relations: { funcion: true, cliente: true } }); }
    async findOne(id) {
        const item = await this.repo.findOne({
            where: { idBoleto: id },
            relations: { funcion: true, cliente: true },
        });
        if (!item)
            throw new common_1.NotFoundException(`El boleto con id ${id} no existe`);
        return item;
    }
    async create(dto) {
        return this.dataSource.transaction(async (manager) => {
            const funcion = await manager.getRepository(funcion_entity_1.Funcion).findOne({
                where: { idFuncion: dto.idFuncion },
                relations: { sala: true },
                lock: { mode: 'pessimistic_write' },
            });
            if (!funcion)
                throw new common_1.NotFoundException(`La función con id ${dto.idFuncion} no existe`);
            const cliente = await manager.getRepository(cliente_entity_1.Cliente).findOne({ where: { idCliente: dto.idCliente } });
            if (!cliente)
                throw new common_1.NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
            await this.validarAsiento(manager, dto.idFuncion, dto.numeroAsiento, funcion.sala.capacidad);
            const boleto = manager.getRepository(boleto_entity_1.Boleto).create({
                ...dto,
                precioPagado: dto.precioPagado !== undefined ? dto.precioPagado.toFixed(2) : funcion.precio,
            });
            try {
                return await manager.getRepository(boleto_entity_1.Boleto).save(boleto);
            }
            catch (error) {
                if (error?.driverError?.code === '23505')
                    throw new common_1.ConflictException(`El asiento ${dto.numeroAsiento} ya está ocupado para esta función`);
                throw error;
            }
        });
    }
    async validarAsiento(manager, idFuncion, asiento, capacidad, excluirId) {
        if (asiento < 1 || asiento > capacidad)
            throw new common_1.BadRequestException(`El número de asiento debe estar entre 1 y ${capacidad}`);
        const query = manager.getRepository(boleto_entity_1.Boleto).createQueryBuilder('boleto')
            .where('boleto.idFuncion = :idFuncion', { idFuncion })
            .andWhere('boleto.numeroAsiento = :asiento', { asiento });
        if (excluirId)
            query.andWhere('boleto.idBoleto != :excluirId', { excluirId });
        const ocupado = await query.getOne();
        if (ocupado)
            throw new common_1.BadRequestException(`El asiento ${asiento} ya está ocupado para esta función`);
    }
    async update(id, dto) {
        return this.dataSource.transaction(async (manager) => {
            const boletoRepo = manager.getRepository(boleto_entity_1.Boleto);
            const boleto = await boletoRepo.findOne({ where: { idBoleto: id } });
            if (!boleto)
                throw new common_1.NotFoundException(`El boleto con id ${id} no existe`);
            const idFuncion = dto.idFuncion ?? boleto.idFuncion;
            const numeroAsiento = dto.numeroAsiento ?? boleto.numeroAsiento;
            const funcion = await manager.getRepository(funcion_entity_1.Funcion).findOne({
                where: { idFuncion },
                relations: { sala: true },
                lock: { mode: 'pessimistic_write' },
            });
            if (!funcion)
                throw new common_1.NotFoundException(`La función con id ${idFuncion} no existe`);
            if (dto.idCliente !== undefined) {
                const cliente = await manager.getRepository(cliente_entity_1.Cliente).findOne({ where: { idCliente: dto.idCliente } });
                if (!cliente)
                    throw new common_1.NotFoundException(`El cliente con id ${dto.idCliente} no existe`);
            }
            await this.validarAsiento(manager, idFuncion, numeroAsiento, funcion.sala.capacidad, id);
            Object.assign(boleto, dto);
            if (dto.precioPagado !== undefined)
                boleto.precioPagado = dto.precioPagado.toFixed(2);
            boleto.idFuncion = idFuncion;
            boleto.numeroAsiento = numeroAsiento;
            if (dto.precioPagado === undefined && dto.idFuncion !== undefined)
                boleto.precioPagado = funcion.precio;
            try {
                return await boletoRepo.save(boleto);
            }
            catch (error) {
                if (error?.driverError?.code === '23505')
                    throw new common_1.ConflictException(`El asiento ${numeroAsiento} ya está ocupado para esta función`);
                throw error;
            }
        });
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete(id);
        return { mensaje: 'Boleto anulado correctamente' };
    }
};
exports.BoletosService = BoletosService;
exports.BoletosService = BoletosService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(boleto_entity_1.Boleto)),
    __param(1, (0, typeorm_1.InjectDataSource)()),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.DataSource])
], BoletosService);
//# sourceMappingURL=boletos.service.js.map