import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { FuncionesService } from './funciones.service';
import { CreateFuncionDto } from './dto/create-funcion.dto';
import { UpdateFuncionDto } from './dto/update-funcion.dto';

@ApiTags('funciones')
@Controller('funciones')
export class FuncionesController {
  constructor(private readonly service: FuncionesService) {}

  @Get()
  @ApiOperation({ summary: 'Listar funciones con sala y película' })
  @ApiResponse({ status: 200, description: 'Listado obtenido' })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener función con sala, película y boletos' })
  @ApiResponse({ status: 404, description: 'Función no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear función' })
  @ApiResponse({ status: 201, description: 'Función creada' })
  @ApiResponse({ status: 404, description: 'Sala o película inexistente' })
  create(@Body() dto: CreateFuncionDto) { return this.service.create(dto); }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar función' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateFuncionDto) { return this.service.update(id, dto); }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar función (soft delete)' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
