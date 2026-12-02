
import {
  IsDateString,
  IsInt,
  IsNumber,
  IsPositive,
} from 'class-validator';

export class CreateFuncionDto {
  @IsDateString()
  fechaHora!: string;

  @IsNumber()
  @IsPositive()
  precio!: number;

  @IsInt()
  @IsPositive()
  idSala!: number;

  @IsInt()
  @IsPositive()
  idPelicula!: number;
}

