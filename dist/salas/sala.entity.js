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
exports.Sala = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../common/base.entity");
const funcion_entity_1 = require("../funciones/funcion.entity");
let Sala = class Sala extends base_entity_1.BaseEntity {
};
exports.Sala = Sala;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Sala.prototype, "idSala", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 100 }),
    __metadata("design:type", String)
], Sala.prototype, "nombre", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Sala.prototype, "capacidad", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 10 }),
    __metadata("design:type", String)
], Sala.prototype, "tipo", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => funcion_entity_1.Funcion, (funcion) => funcion.sala),
    __metadata("design:type", Array)
], Sala.prototype, "funciones", void 0);
exports.Sala = Sala = __decorate([
    (0, typeorm_1.Entity)('sala')
], Sala);
//# sourceMappingURL=sala.entity.js.map