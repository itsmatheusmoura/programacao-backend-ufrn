import SenhaService from '../services/SenhaService.js';

class SenhaController {
  async retirarSenha(req, res, next) {
    try {
      const senha = await SenhaService.retirarSenha(req.body);
      res.status(201).json({
        sucesso: true,
        mensagem: 'Senha retirada com sucesso',
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async buscarTodas(req, res, next) {
    try {
      const filtro = {};
      if (req.query.status) {
        filtro.status = req.query.status;
      }
      if (req.query.tipo) {
        filtro.tipo = req.query.tipo;
      }

      const senhas = await SenhaService.buscarTodas(filtro);
      res.status(200).json({
        sucesso: true,
        dados: senhas
      });
    } catch (error) {
      next(error);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      const senha = await SenhaService.buscarPorId(req.params.id);
      res.status(200).json({
        sucesso: true,
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async buscarAguardando(req, res, next) {
    try {
      const tipo = req.query.tipo || null;
      const senhas = await SenhaService.buscarAguardando(tipo);
      res.status(200).json({
        sucesso: true,
        dados: senhas
      });
    } catch (error) {
      next(error);
    }
  }

  async chamarProximaSenha(req, res, next) {
    try {
      const senha = await SenhaService.chamarProximaSenha(
        req.body,
        req.usuario.id
      );
      res.status(200).json({
        sucesso: true,
        mensagem: 'Senha chamada com sucesso',
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async chamarSenhaEspecifica(req, res, next) {
    try {
      const senha = await SenhaService.chamarSenhaEspecifica(
        req.params.id,
        req.body,
        req.usuario.id
      );
      res.status(200).json({
        sucesso: true,
        mensagem: 'Senha chamada com sucesso',
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async atenderSenha(req, res, next) {
    try {
      const senha = await SenhaService.atenderSenha(
        req.params.id,
        req.usuario.id
      );
      res.status(200).json({
        sucesso: true,
        mensagem: 'Senha atendida com sucesso',
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async cancelarSenha(req, res, next) {
    try {
      const senha = await SenhaService.cancelarSenha(req.params.id);
      res.status(200).json({
        sucesso: true,
        mensagem: 'Senha cancelada com sucesso',
        dados: senha
      });
    } catch (error) {
      next(error);
    }
  }

  async obterEstatisticas(req, res, next) {
    try {
      const estatisticas = await SenhaService.obterEstatisticas();
      res.status(200).json({
        sucesso: true,
        dados: estatisticas
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new SenhaController();
