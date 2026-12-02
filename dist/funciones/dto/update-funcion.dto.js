"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateFuncionDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_funcion_dto_1 = require("./create-funcion.dto");
class UpdateFuncionDto extends (0, mapped_types_1.PartialType)(create_funcion_dto_1.CreateFuncionDto) {
}
exports.UpdateFuncionDto = UpdateFuncionDto;
//# sourceMappingURL=update-funcion.dto.js.map