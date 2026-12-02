import { UsuariosService } from './usuarios.service';
export declare class UsuariosController {
    private readonly service;
    constructor(service: UsuariosService);
    listar(): Promise<import("./usuario.entity").Usuario[]>;
}
