import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';
export declare class UsuariosService {
    private readonly repo;
    constructor(repo: Repository<Usuario>);
    listar(): Promise<Usuario[]>;
    crear(datos: {
        username: string;
        email: string;
        password: string;
    }): Promise<Usuario>;
    buscarPorEmail(email: string): Promise<Usuario | null>;
    buscarPorId(id: number): Promise<Usuario | null>;
}
