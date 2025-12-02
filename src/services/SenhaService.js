import SenhaRepository from '../repositories/SenhaRepository.js';
import { CriarSenhaDTO, ChamarSenhaDTO } from '../dtos/SenhaDTO.js';

class SenhaService {
  async retirarSenha(dados) {
    const dto = new CriarSenhaDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    return await SenhaRepository.criar({
      tipo: dto.tipo,
      nomePaciente: dto.nomePaciente,
      cpfPaciente: dto.cpfPaciente,
      observacoes: dto.observacoes,
      status: 'aguardando'
    });
  }

  async buscarTodas(filtro = {}) {
    return await SenhaRepository.buscarTodas(filtro);
  }

  async buscarPorId(id) {
    const senha = await SenhaRepository.buscarPorId(id);
    if (!senha) {
      throw new Error('Senha não encontrada');
    }
    return senha;
  }

  async buscarPorNumero(numero) {
    const senha = await SenhaRepository.buscarPorNumero(numero);
    if (!senha) {
      throw new Error('Senha não encontrada');
    }
    return senha;
  }

  async buscarAguardando(tipo = null) {
    return await SenhaRepository.buscarAguardando(tipo);
  }

  async chamarProximaSenha(dados, usuarioId) {
    const dto = new ChamarSenhaDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const proximaSenha = await SenhaRepository.buscarProximaSenhaFila();

    if (!proximaSenha) {
      throw new Error('Não há senhas aguardando');
    }

    return await SenhaRepository.atualizar(proximaSenha._id, {
      status: 'chamada',
      guiche: dto.guiche,
      dataChamada: new Date(),
      chamadaPor: usuarioId
    });
  }

  async chamarSenhaEspecifica(id, dados, usuarioId) {
    const dto = new ChamarSenhaDTO(dados);
    const erros = dto.validar();

    if (erros.length > 0) {
      throw new Error(erros.join(', '));
    }

    const senha = await SenhaRepository.buscarPorId(id);
    if (!senha) {
      throw new Error('Senha não encontrada');
    }

    if (senha.status !== 'aguardando') {
      throw new Error(`Senha já foi ${senha.status}`);
    }

    return await SenhaRepository.atualizar(id, {
      status: 'chamada',
      guiche: dto.guiche,
      dataChamada: new Date(),
      chamadaPor: usuarioId
    });
  }

  async atenderSenha(id, usuarioId) {
    const senha = await SenhaRepository.buscarPorId(id);
    if (!senha) {
      throw new Error('Senha não encontrada');
    }

    if (senha.status !== 'chamada') {
      throw new Error('Senha precisa estar no status "chamada" para ser atendida');
    }

    return await SenhaRepository.atualizar(id, {
      status: 'atendida',
      dataAtendimento: new Date(),
      atendidaPor: usuarioId
    });
  }

  async cancelarSenha(id) {
    const senha = await SenhaRepository.buscarPorId(id);
    if (!senha) {
      throw new Error('Senha não encontrada');
    }

    if (senha.status === 'atendida') {
      throw new Error('Não é possível cancelar uma senha já atendida');
    }

    return await SenhaRepository.atualizar(id, {
      status: 'cancelada'
    });
  }

  async obterEstatisticas() {
    const aguardando = await SenhaRepository.contarPorStatus('aguardando');
    const chamada = await SenhaRepository.contarPorStatus('chamada');
    const atendida = await SenhaRepository.contarPorStatus('atendida');
    const cancelada = await SenhaRepository.contarPorStatus('cancelada');

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const amanha = new Date(hoje);
    amanha.setDate(amanha.getDate() + 1);

    const senhasHoje = await SenhaRepository.buscarPorData(hoje, amanha);

    return {
      aguardando,
      chamada,
      atendida,
      cancelada,
      total: aguardando + chamada + atendida + cancelada,
      senhasHoje: senhasHoje.length
    };
  }
}

export default new SenhaService();
