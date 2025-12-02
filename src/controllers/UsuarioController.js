import UsuarioService from '../services/UsuarioService.js';

class UsuarioController {
  async criar(req, res, next) {
    try {
      const usuario = await UsuarioService.criar(req.body);
      res.status(201).json({
        sucesso: true,
        mensagem: 'Usuário criado com sucesso',
        dados: usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async buscarTodos(req, res, next) {
    try {
      const filtro = {};
      if (req.query.role) {
        filtro.role = req.query.role;
      }
      if (req.query.ativo !== undefined) {
        filtro.ativo = req.query.ativo === 'true';
      }

      const usuarios = await UsuarioService.buscarTodos(filtro);
      res.status(200).json({
        sucesso: true,
        dados: usuarios
      });
    } catch (error) {
      next(error);
    }
  }

  async buscarPorId(req, res, next) {
    try {
      const usuario = await UsuarioService.buscarPorId(req.params.id);
      res.status(200).json({
        sucesso: true,
        dados: usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async atualizar(req, res, next) {
    try {
      const usuario = await UsuarioService.atualizar(req.params.id, req.body);
      res.status(200).json({
        sucesso: true,
        mensagem: 'Usuário atualizado com sucesso',
        dados: usuario
      });
    } catch (error) {
      next(error);
    }
  }

  async deletar(req, res, next) {
    try {
      await UsuarioService.deletar(req.params.id);
      res.status(200).json({
        sucesso: true,
        mensagem: 'Usuário deletado com sucesso'
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new UsuarioController();
