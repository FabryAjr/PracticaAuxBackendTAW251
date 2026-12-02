import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsInt, IsIn, Min, IsOptional, IsArray, ArrayUnique } from 'class-validator';
export class CreatePeliculaDto {
  @ApiProperty({ example: 'Interestelar' })
  @IsString()
  titulo: string;

  @ApiProperty({ example: 'Un equipo viaja por un agujero de gusano.' })
  @IsString()
  sinopsis: string;

  @ApiProperty({ example: 169 })
  @IsInt()
  @Min(1)
  duracionMin: number;

  @ApiProperty({ enum: ['ATP', '+13', '+18'], example: '+13' })
  @IsString()
  @IsIn(['ATP', '+13', '+18'], { message: 'La clasificación debe ser ATP, +13 o +18' })
  clasificacion: string;

  @ApiPropertyOptional({ example: [1, 2], type: [Number] })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true, message: 'Cada idGenero debe ser un entero' })
  idGeneros?: number[];
}
