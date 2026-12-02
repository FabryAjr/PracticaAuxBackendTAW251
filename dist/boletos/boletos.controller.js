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
exports.BoletosController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../common/jwt-auth.guard");
const boletos_service_1 = require("./boletos.service");
const create_boleto_dto_1 = require("./dto/create-boleto.dto");
const update_boleto_dto_1 = require("./dto/update-boleto.dto");
let BoletosController = class BoletosController {
    constructor(service) {
        this.service = service;
    }
    findAll() { return this.service.findAll(); }
    findOne(id) { return this.service.findOne(id); }
    create(dto) { return this.service.create(dto); }
    update(id, dto) { return this.service.update(id, dto); }
    remove(id) { return this.service.remove(id); }
};
exports.BoletosController = BoletosController;
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Listar boletos con función y cliente' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Listado obtenido' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BoletosController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({ summary: 'Obtener boleto con función y cliente' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Boleto no encontrado' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BoletosController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Vender boleto validando asiento y capacidad' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Boleto vendido' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Asiento ocupado o fuera de rango' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Función o cliente inexistente' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_boleto_dto_1.CreateBoletoDto]),
    __metadata("design:returntype", void 0)
], BoletosController.prototype, "create", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Actualizar boleto y volver a validar reglas de negocio' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Boleto actualizado' }),
    (0, swagger_1.ApiResponse)({ status: 400, description: 'Asiento ocupado o fuera de rango' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_boleto_dto_1.UpdateBoletoDto]),
    __metadata("design:returntype", void 0)
], BoletosController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Anular boleto (soft delete)' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BoletosController.prototype, "remove", null);
exports.BoletosController = BoletosController = __decorate([
    (0, swagger_1.ApiTags)('boletos'),
    (0, common_1.Controller)('boletos'),
    __metadata("design:paramtypes", [boletos_service_1.BoletosService])
], BoletosController);
//# sourceMappingURL=boletos.controller.js.map