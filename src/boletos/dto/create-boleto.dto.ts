import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';
export class CreateBoletoDto {
  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idFuncion: number;

  @ApiProperty({ example: 1 })
  @IsInt()
  @Min(1)
  idCliente: number;

  @ApiProperty({ example: 15 })
  @IsInt()
  @Min(1)
  numeroAsiento: number;

  @ApiPropertyOptional({ example: 35.5 })
  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  precioPagado?: number;
}
