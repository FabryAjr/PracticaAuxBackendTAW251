import { JwtService } from '@nestjs/jwt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly usuarios;
    private readonly jwt;
    constructor(usuarios: UsuariosService, jwt: JwtService);
    register(dto: RegisterDto): Promise<{
        idUsuario: number;
        username: string;
        email: string;
        creadoEn: Date;
        actualizadoEn: Date;
        eliminadoEn: Date | null;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
    }>;
}
