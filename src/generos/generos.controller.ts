import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { GenerosService } from './generos.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { UpdateGeneroDto } from './dto/update-genero.dto';

@ApiTags('generos')
@Controller('generos')
export class GenerosController {
  constructor(private readonly service: GenerosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar generos' })
  @ApiResponse({ status: 200, description: 'Listado obtenido' })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener genero por id' })
  @ApiResponse({ status: 404, description: 'Registro no encontrado' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear genero' })
  @ApiResponse({ status: 201, description: 'Registro creado' })
  @ApiResponse({ status: 401, description: 'Token inválido o ausente' })
  create(@Body() dto: CreateGeneroDto) { return this.service.create(dto); }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar genero' })
  @ApiResponse({ status: 200, description: 'Registro actualizado' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateGeneroDto) { return this.service.update(id, dto); }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar genero (soft delete)' })
  @ApiResponse({ status: 200, description: 'Registro eliminado' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }
}
