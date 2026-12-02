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
exports.FuncionesService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const funcion_entity_1 = require("./funcion.entity");
const sala_entity_1 = require("../salas/sala.entity");
const pelicula_entity_1 = require("../peliculas/pelicula.entity");
let FuncionesService = class FuncionesService {
    constructor(repo, salas, peliculas) {
        this.repo = repo;
        this.salas = salas;
        this.peliculas = peliculas;
    }
    findAll() {
        return this.repo.find({
            relations: { sala: true, pelicula: true },
        });
    }
    async findOne(id) {
        const item = await this.repo.findOne({
            where: { idFuncion: id },
            relations: {
                sala: true,
                pelicula: true,
                boletos: true,
            },
        });
        if (!item) {
            throw new common_1.NotFoundException(`La función con id ${id} no existe`);
        }
        return item;
    }
    async validarReferencias(dto) {
        if (dto.idSala !== undefined &&
            !await this.salas.findOne({
                where: { idSala: dto.idSala },
            })) {
            throw new common_1.NotFoundException(`La sala con id ${dto.idSala} no existe`);
        }
        if (dto.idPelicula !== undefined &&
            !await this.peliculas.findOne({
                where: { idPelicula: dto.idPelicula },
            })) {
            throw new common_1.NotFoundException(`La película con id ${dto.idPelicula} no existe`);
        }
    }
    async create(dto) {
        await this.validarReferencias(dto);
        const sala = await this.salas.findOne({
            where: { idSala: dto.idSala },
        });
        const pelicula = await this.peliculas.findOne({
            where: { idPelicula: dto.idPelicula },
        });
        const funcion = this.repo.create({
            ...dto,
            fechaHora: new Date(dto.fechaHora),
            precio: dto.precio.toFixed(2),
            sala: sala,
            pelicula: pelicula,
        });
        return this.repo.save(funcion);
    }
    async update(id, dto) {
        const item = await this.findOne(id);
        await this.validarReferencias(dto);
        if (dto.fechaHora !== undefined) {
            item.fechaHora = new Date(dto.fechaHora);
        }
        if (dto.precio !== undefined) {
            item.precio = dto.precio.toFixed(2);
        }
        if (dto.idSala !== undefined) {
            const sala = await this.salas.findOne({
                where: { idSala: dto.idSala },
            });
            item.sala = sala;
            item.idSala = dto.idSala;
        }
        if (dto.idPelicula !== undefined) {
            const pelicula = await this.peliculas.findOne({
                where: { idPelicula: dto.idPelicula },
            });
            item.pelicula = pelicula;
            item.idPelicula = dto.idPelicula;
        }
        return this.repo.save(item);
    }
    async remove(id) {
        await this.findOne(id);
        await this.repo.softDelete(id);
        return {
            mensaje: 'Función eliminada correctamente',
        };
    }
};
exports.FuncionesService = FuncionesService;
exports.FuncionesService = FuncionesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(funcion_entity_1.Funcion)),
    __param(1, (0, typeorm_1.InjectRepository)(sala_entity_1.Sala)),
    __param(2, (0, typeorm_1.InjectRepository)(pelicula_entity_1.Pelicula)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], FuncionesService);
//# sourceMappingURL=funciones.service.js.map