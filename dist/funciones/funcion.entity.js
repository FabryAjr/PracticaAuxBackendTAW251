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
exports.Funcion = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../common/base.entity");
const sala_entity_1 = require("../salas/sala.entity");
const pelicula_entity_1 = require("../peliculas/pelicula.entity");
const boleto_entity_1 = require("../boletos/boleto.entity");
let Funcion = class Funcion extends base_entity_1.BaseEntity {
};
exports.Funcion = Funcion;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Funcion.prototype, "idFuncion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Funcion.prototype, "idSala", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Funcion.prototype, "idPelicula", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => sala_entity_1.Sala, (sala) => sala.funciones, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'idSala' }),
    __metadata("design:type", sala_entity_1.Sala)
], Funcion.prototype, "sala", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => pelicula_entity_1.Pelicula, (pelicula) => pelicula.funciones, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'idPelicula' }),
    __metadata("design:type", pelicula_entity_1.Pelicula)
], Funcion.prototype, "pelicula", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp' }),
    __metadata("design:type", Date)
], Funcion.prototype, "fechaHora", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], Funcion.prototype, "precio", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => boleto_entity_1.Boleto, (boleto) => boleto.funcion),
    __metadata("design:type", Array)
], Funcion.prototype, "boletos", void 0);
exports.Funcion = Funcion = __decorate([
    (0, typeorm_1.Entity)('funcion')
], Funcion);
//# sourceMappingURL=funcion.entity.js.map