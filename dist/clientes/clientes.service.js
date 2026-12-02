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
exports.ClientesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const cliente_entity_1 = require("./cliente.entity");
let ClientesService = class ClientesService {
    constructor(repo) {
        this.repo = repo;
    }
    findAll() { return this.repo.find(); }
    async findOne(id) {
        const item = await this.repo.findOne({ where: { idCliente: id }, relations: { boletos: { funcion: true } } });
        if (!item)
            throw new common_1.NotFoundException(`Cliente con id ${id} no existe`);
        return item;
    }
    async create(dto) {
        try {
            return await this.repo.save(this.repo.create(dto));
        }
        catch (error) {
            if (error instanceof typeorm_2.QueryFailedError && error.driverError?.code === '23505')
                throw new common_1.ConflictException('Ya existe un registro con esos datos únicos');
            throw error;
        }
    }
    async update(id, dto) {
        const item = await this.findOne(id);
        Object.assign(item, dto);
        try {
            return await this.repo.save(item);
        }
        catch (error) {
            if (error instanceof typeorm_2.QueryFailedError && error.driverError?.code === '23505')
                throw new common_1.ConflictException('Ya existe un registro con esos datos únicos');
            throw error;
        }
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete({ idCliente: id });
        return { mensaje: 'Cliente eliminado correctamente' };
    }
};
exports.ClientesService = ClientesService;
exports.ClientesService = ClientesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(cliente_entity_1.Cliente)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], ClientesService);
//# sourceMappingURL=clientes.service.js.map