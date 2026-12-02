import { CreatePeliculaDto } from './create-pelicula.dto';
declare const UpdatePeliculaDto_base: import("@nestjs/mapped-types").MappedType<Partial<Omit<CreatePeliculaDto, "idGeneros">>>;
export declare class UpdatePeliculaDto extends UpdatePeliculaDto_base {
}
export {};
