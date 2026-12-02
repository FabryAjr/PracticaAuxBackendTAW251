import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { BoletosService } from './boletos.service';
import { CreateBoletoDto } from './dto/create-boleto.dto';
import { UpdateBoletoDto } from './dto/update-boleto.dto';

@ApiTags('boletos')
@Controller('boletos')
export class BoletosController {
  constructor(private readonly service: BoletosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar boletos con función y cliente' })
  @ApiResponse({ status: 200, description: 'Listado obtenido' })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener boleto con función y cliente' })
  @ApiResponse({ status: 404, description: 'Boleto no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Vender boleto validando asiento y capacidad' })
  @ApiResponse({ status: 201, description: 'Boleto vendido' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  @ApiResponse({ status: 404, description: 'Función o cliente inexistente' })
  create(@Body() dto: CreateBoletoDto) { return this.service.create(dto); }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar boleto y volver a validar reglas de negocio' })
  @ApiResponse({ status: 200, description: 'Boleto actualizado' })
  @ApiResponse({ status: 400, description: 'Asiento ocupado o fuera de rango' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateBoletoDto) { return this.service.update(id, dto); }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Anular boleto (soft delete)' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
