import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsInt, IsIn, Min } from 'class-validator';
export class CreateSalaDto {
  @ApiProperty({ example: 'Sala 1' })
  @IsString()
  nombre: string;

  @ApiProperty({ example: 120 })
  @IsInt({ message: 'La capacidad debe ser un entero' })
  @Min(1, { message: 'La capacidad debe ser al menos 1' })
  capacidad: number;

  @ApiProperty({ enum: ['2D', '3D', 'IMAX'], example: '2D' })
  @IsString()
  @IsIn(['2D', '3D', 'IMAX'], { message: 'El tipo debe ser 2D, 3D o IMAX' })
  tipo: string;
}
