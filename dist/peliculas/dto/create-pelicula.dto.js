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
exports.CreatePeliculaDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class CreatePeliculaDto {
}
exports.CreatePeliculaDto = CreatePeliculaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Interestelar' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePeliculaDto.prototype, "titulo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Un equipo viaja por un agujero de gusano.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreatePeliculaDto.prototype, "sinopsis", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 169 }),
    (0, class_validator_1.IsInt)(),
    (0, class_validator_1.Min)(1),
    __metadata("design:type", Number)
], CreatePeliculaDto.prototype, "duracionMin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['ATP', '+13', '+18'], example: '+13' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsIn)(['ATP', '+13', '+18'], { message: 'La clasificación debe ser ATP, +13 o +18' }),
    __metadata("design:type", String)
], CreatePeliculaDto.prototype, "clasificacion", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: [1, 2], type: [Number] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ArrayUnique)(),
    (0, class_validator_1.IsInt)({ each: true, message: 'Cada idGenero debe ser un entero' }),
    __metadata("design:type", Array)
], CreatePeliculaDto.prototype, "idGeneros", void 0);
//# sourceMappingURL=create-pelicula.dto.js.map