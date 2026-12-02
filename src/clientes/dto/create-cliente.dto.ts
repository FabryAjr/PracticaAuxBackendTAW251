import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEmail, MinLength } from 'class-validator';
export class CreateClienteDto {
  @ApiProperty({ example: 'Ana María' })
  @IsString()
  nombres: string;

  @ApiProperty({ example: 'Pérez' })
  @IsString()
  paterno: string;

  @ApiProperty({ example: 'Gómez' })
  @IsString()
  materno: string;

  @ApiProperty({ example: 'ana@email.com' })
  @IsEmail({}, { message: 'El email no tiene un formato válido' })
  email: string;
}
