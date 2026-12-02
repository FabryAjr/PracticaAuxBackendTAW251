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
exports.PeliculasService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const pelicula_entity_1 = require("./pelicula.entity");
const genero_entity_1 = require("../generos/genero.entity");
let PeliculasService = class PeliculasService {
    constructor(peliculas, generos) {
        this.peliculas = peliculas;
        this.generos = generos;
    }
    findAll() {
        return this.peliculas.find({ relations: { generos: true } });
    }
    async findOne(id) {
        const pelicula = await this.peliculas.findOne({
            where: { idPelicula: id },
            relations: { generos: true, funciones: true },
        });
        if (!pelicula)
            throw new common_1.NotFoundException(`La película con id ${id} no existe`);
        return pelicula;
    }
    async obtenerGeneros(ids) {
        if (!ids?.length)
            return [];
        const generos = await this.generos.find({ where: { idGenero: (0, typeorm_2.In)(ids) } });
        const faltantes = ids.filter((id) => !generos.some((g) => g.idGenero === id));
        if (faltantes.length)
            throw new common_1.NotFoundException(`El género con id ${faltantes[0]} no existe`);
        return generos;
    }
    async create(dto) {
        const { idGeneros, ...datos } = dto;
        const pelicula = this.peliculas.create(datos);
        if (idGeneros)
            pelicula.generos = await this.obtenerGeneros(idGeneros);
        return this.peliculas.save(pelicula);
    }
    async update(id, dto) {
        const pelicula = await this.findOne(id);
        Object.assign(pelicula, dto);
        return this.peliculas.save(pelicula);
    }
    async remove(id) {
        await this.findOne(id);
        await this.peliculas.softDelete(id);
        return { mensaje: 'Película eliminada correctamente' };
    }
    async asignarGeneros(id, idGeneros) {
        const pelicula = await this.findOne(id);
        const nuevos = await this.obtenerGeneros(idGeneros);
        const actuales = pelicula.generos || [];
        pelicula.generos = [...new Map([...actuales, ...nuevos].map(g => [g.idGenero, g])).values()];
        return this.peliculas.save(pelicula);
    }
    async quitarGenero(id, idGenero) {
        const pelicula = await this.findOne(id);
        const genero = await this.generos.findOne({ where: { idGenero } });
        if (!genero)
            throw new common_1.NotFoundException(`El género con id ${idGenero} no existe`);
        pelicula.generos = (pelicula.generos || []).filter(g => g.idGenero !== idGenero);
        return this.peliculas.save(pelicula);
    }
};
exports.PeliculasService = PeliculasService;
exports.PeliculasService = PeliculasService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(pelicula_entity_1.Pelicula)),
    __param(1, (0, typeorm_1.InjectRepository)(genero_entity_1.Genero)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], PeliculasService);
//# sourceMappingURL=peliculas.service.js.map