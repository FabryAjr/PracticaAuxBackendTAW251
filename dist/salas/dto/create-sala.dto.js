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
exports.CreateSalaDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreateSalaDto {
}
exports.CreateSalaDto = CreateSalaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Sala 1' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSalaDto.prototype, "nombre", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 120 }),
    (0, class_validator_1.IsInt)({ message: 'La capacidad debe ser un entero' }),
    (0, class_validator_1.Min)(1, { message: 'La capacidad debe ser al menos 1' }),
    __metadata("design:type", Number)
], CreateSalaDto.prototype, "capacidad", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['2D', '3D', 'IMAX'], example: '2D' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['2D', '3D', 'IMAX'], { message: 'El tipo debe ser 2D, 3D o IMAX' }),
    __metadata("design:type", String)
], CreateSalaDto.prototype, "tipo", void 0);
//# sourceMappingURL=create-sala.dto.js.map