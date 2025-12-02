import jwt from 'jsonwebtoken';
import UsuarioRepository from '../repositories/UsuarioRepository.js';
import { CriarUsuarioDTO, LoginDTO } from '../dtos/UsuarioDTO.js';

class AuthService {
  async registrar(dados) {
    const dto = new CriarUsuarioDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const usuarioExiste = await UsuarioRepository.contarPorEmail(dto.email);
    if (usuarioExiste > 0) {
      throw new Error('Email já cadastrado');
    }

    const usuario = await UsuarioRepository.criar(dto);
    const token = this.gerarToken(usuario);

    return {
      usuario,
      token
    };
  }

  async login(dados) {
    const dto = new LoginDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const usuario = await UsuarioRepository.buscarPorEmail(dto.email);
    if (!usuario) {
      throw new Error('Credenciais inválidas');
    }

    if (!usuario.ativo) {
      throw new Error('Usuário inativo');
    }

    const senhaValida = await usuario.compararSenha(dto.senha);
    if (!senhaValida) {
      throw new Error('Credenciais inválidas');
    }

    const token = this.gerarToken(usuario);

    usuario.senha = undefined;

    return {
      usuario,
      token
    };
  }

  gerarToken(usuario) {
    return jwt.sign(
      {
        id: usuario._id,
        email: usuario.email,
        role: usuario.role
      },
      process.env.JWT_SECRET,
      {
        expiresIn: process.env.JWT_EXPIRES_IN || '24h'
      }
    );
  }

  verificarToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
      throw new Error('Token inválido');
    }
  }
}

export default new AuthService();
