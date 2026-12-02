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
exports.Boleto = void 0;
const typeorm_1 = require("typeorm");
const base_entity_1 = require("../common/base.entity");
const funcion_entity_1 = require("../funciones/funcion.entity");
const cliente_entity_1 = require("../clientes/cliente.entity");
let Boleto = class Boleto extends base_entity_1.BaseEntity {
};
exports.Boleto = Boleto;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)(),
    __metadata("design:type", Number)
], Boleto.prototype, "idBoleto", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Boleto.prototype, "idFuncion", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Boleto.prototype, "idCliente", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => funcion_entity_1.Funcion, (funcion) => funcion.boletos, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'idFuncion' }),
    __metadata("design:type", funcion_entity_1.Funcion)
], Boleto.prototype, "funcion", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => cliente_entity_1.Cliente, (cliente) => cliente.boletos, { nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'idCliente' }),
    __metadata("design:type", cliente_entity_1.Cliente)
], Boleto.prototype, "cliente", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int' }),
    __metadata("design:type", Number)
], Boleto.prototype, "numeroAsiento", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'decimal', precision: 10, scale: 2 }),
    __metadata("design:type", String)
], Boleto.prototype, "precioPagado", void 0);
exports.Boleto = Boleto = __decorate([
    (0, typeorm_1.Entity)('boleto'),
    (0, typeorm_1.Index)('UQ_boleto_funcion_asiento_activo', ['idFuncion', 'numeroAsiento'], {
        unique: true,
        where: '"eliminadoEn" IS NULL',
    })
], Boleto);
//# sourceMappingURL=boleto.entity.js.map