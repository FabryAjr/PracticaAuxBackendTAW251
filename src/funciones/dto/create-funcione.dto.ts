import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsDateString, IsNumber, IsPositive, Min } from 'class-validator';
export class CreateFuncionDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idSala: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idPelicula: number;

  @ApiProperty({ example: '2026-12-01T19:30:00.000Z' })
  @IsDateString({}, { message: 'fechaHora debe ser una fecha ISO válida' })
  fechaHora: string;

  @ApiProperty({ example: 35.5 })
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precio: number;
}
