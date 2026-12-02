import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Boleto } from './boleto.entity';
import { BoletosService } from './boletos.service';
import { BoletosController } from './boletos.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Boleto])],
  controllers: [BoletosController],
  providers: [BoletosService],
})
export class BoletosModule {}
