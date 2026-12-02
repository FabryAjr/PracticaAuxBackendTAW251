import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsuariosService } from '../usuarios/usuarios.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(private readonly usuarios: UsuariosService, private readonly jwt: JwtService) {}

  async register(dto: RegisterDto) {
    const password = await bcrypt.hash(dto.password, 12);
    const usuario = await this.usuarios.crear({ ...dto, password });
    const { password: _password, ...seguro } = usuario;
    return seguro;
  }

  async login(dto: LoginDto) {
    const usuario = await this.usuarios.buscarPorEmail(dto.email);
    if (!usuario || !await bcrypt.compare(dto.password, usuario.password))
      throw new UnauthorizedException('Credenciales incorrectas');

    const payload = { sub: usuario.idUsuario, email: usuario.email };
    return { access_token: await this.jwt.signAsync(payload) };
  }
}
