import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { PeliculasService } from './peliculas.service';
import { CreatePeliculaDto } from './dto/create-pelicula.dto';
import { UpdatePeliculaDto } from './dto/update-pelicula.dto';
import { AsignarGenerosDto } from './dto/asignar-generos.dto';

@ApiTags('peliculas')
@Controller('peliculas')
export class PeliculasController {
  constructor(private readonly service: PeliculasService) {}

  @Get()
  @ApiOperation({ summary: 'Listar películas incluyendo géneros' })
  @ApiResponse({ status: 200, description: 'Listado de películas' })
  findAll() { return this.service.findAll(); }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener película con géneros y funciones' })
  @ApiResponse({ status: 404, description: 'Película no encontrada' })
  findOne(@Param('id', ParseIntPipe) id: number) { return this.service.findOne(id); }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Crear película y asignar géneros opcionales' })
  @ApiResponse({ status: 201, description: 'Película creada' })
  @ApiResponse({ status: 404, description: 'Algún género no existe' })
  create(@Body() dto: CreatePeliculaDto) { return this.service.create(dto); }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizar datos de película' })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePeliculaDto) { return this.service.update(id, dto); }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Eliminar película (soft delete)' })
  remove(@Param('id', ParseIntPipe) id: number) { return this.service.remove(id); }

  @Post(':id/generos')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Asignar géneros a una película' })
  asignar(@Param('id', ParseIntPipe) id: number, @Body() dto: AsignarGenerosDto) {
    return this.service.asignarGeneros(id, dto.idGeneros);
  }

  @Delete(':id/generos/:idGenero')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Quitar un género de una película' })
  quitar(@Param('id', ParseIntPipe) id: number, @Param('idGenero', ParseIntPipe) idGenero: number) {
    return this.service.quitarGenero(id, idGenero);
  }
}
