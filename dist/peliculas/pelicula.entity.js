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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Pelicula = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../common/base.entity");
const genero_entity_1 = require("../generos/genero.entity");
const funcion_entity_1 = require("../funciones/funcion.entity");
let Pelicula = class Pelicula extends base_entity_1.BaseEntity {
};
exports.Pelicula = Pelicula;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Pelicula.prototype, "idPelicula", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 180 }),
    __metadata("design:type", String)
], Pelicula.prototype, "titulo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    __metadata("design:type", String)
], Pelicula.prototype, "sinopsis", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Pelicula.prototype, "duracionMin", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], Pelicula.prototype, "clasificacion", void 0);
__decorate([
    (0, typeorm_1.ManyToMany)(() => genero_entity_1.Genero, (genero) => genero.peliculas),
    (0, typeorm_1.JoinTable)({
        name: 'pelicula_genero',
        joinColumn: { name: 'idPelicula', referencedColumnName: 'idPelicula' },
        inverseJoinColumn: { name: 'idGenero', referencedColumnName: 'idGenero' },
    }),
    __metadata("design:type", Array)
], Pelicula.prototype, "generos", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => funcion_entity_1.Funcion, (funcion) => funcion.pelicula),
    __metadata("design:type", Array)
], Pelicula.prototype, "funciones", void 0);
exports.Pelicula = Pelicula = __decorate([
    (0, typeorm_1.Entity)('pelicula')
], Pelicula);
//# sourceMappingURL=pelicula.entity.js.map