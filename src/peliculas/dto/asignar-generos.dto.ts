import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, ArrayUnique, Min } from 'class-validator';
export class AsignarGenerosDto {
  @ApiProperty({ example: [1, 2], type: [Number] })
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @Min(1, { each: true })
  idGeneros: number[];
}
