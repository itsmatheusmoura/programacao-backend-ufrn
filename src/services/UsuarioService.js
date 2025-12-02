import UsuarioRepository from '../repositories/UsuarioRepository.js';
import { CriarUsuarioDTO, AtualizarUsuarioDTO } from '../dtos/UsuarioDTO.js';

class UsuarioService {
  async criar(dados) {
    const dto = new CriarUsuarioDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const usuarioExiste = await UsuarioRepository.contarPorEmail(dto.email);
    if (usuarioExiste > 0) {
      throw new Error('Email já cadastrado');
    }

    return await UsuarioRepository.criar(dto);
  }

  async buscarTodos(filtro = {}) {
    return await UsuarioRepository.buscarTodos(filtro);
  }

  async buscarPorId(id) {
    const usuario = await UsuarioRepository.buscarPorId(id);
    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }
    return usuario;
  }

  async atualizar(id, dados) {
    const dto = new AtualizarUsuarioDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const usuario = await UsuarioRepository.buscarPorId(id);
    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }

    if (dto.email && dto.email !== usuario.email) {
      const emailExiste = await UsuarioRepository.contarPorEmail(dto.email);
      if (emailExiste > 0) {
        throw new Error('Email já cadastrado');
      }
    }

    const dadosLimpos = {};
    if (dto.nome) dadosLimpos.nome = dto.nome;
    if (dto.email) dadosLimpos.email = dto.email;
    if (dto.role) dadosLimpos.role = dto.role;
    if (dto.ativo !== undefined) dadosLimpos.ativo = dto.ativo;

    return await UsuarioRepository.atualizar(id, dadosLimpos);
  }

  async deletar(id) {
    const usuario = await UsuarioRepository.buscarPorId(id);
    if (!usuario) {
      throw new Error('Usuário não encontrado');
    }

    return await UsuarioRepository.deletar(id);
  }
}

export default new UsuarioService();
