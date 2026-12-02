import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength } from 'class-validator';
export class CreateGeneroDto {
  @ApiProperty({ example: 'Ciencia ficción' })
  @IsString()
  @MinLength(2, { message: 'El nombre debe tener al menos 2 caracteres' })
  nombre: string;

  @ApiProperty({ example: 'Historias de ciencia y tecnología' })
  @IsString()
  descripcion: string;
}
