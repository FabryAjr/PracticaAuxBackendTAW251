import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly service;
    constructor(service: AuthService);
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
