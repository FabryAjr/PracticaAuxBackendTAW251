import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';

@Injectable()
export class UsuariosService {
  constructor(@InjectRepository(Usuario) private readonly repo: Repository<Usuario>) {}

  listar() { return this.repo.find(); }

  async crear(datos: { username: string; email: string; password: string }) {
    const existe = await this.repo.findOne({
      where: [{ email: datos.email }, { username: datos.username }],
      withDeleted: true,
    });
    if (existe) throw new ConflictException('El email o username ya está registrado');
    return this.repo.save(this.repo.create(datos));
  }

  buscarPorEmail(email: string) {
    return this.repo.createQueryBuilder('usuario')
      .addSelect('usuario.password')
      .where('usuario.email = :email', { email })
      .getOne();
  }

  buscarPorId(id: number) { return this.repo.findOne({ where: { idUsuario: id } }); }
}
