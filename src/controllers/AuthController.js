import AuthService from '../services/AuthService.js';

class AuthController {
  async registrar(req, res, next) {
    try {
      const resultado = await AuthService.registrar(req.body);
      res.status(201).json({
        sucesso: true,
        mensagem: 'Usuário registrado com sucesso',
        dados: resultado
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req, res, next) {
    try {
      const resultado = await AuthService.login(req.body);
      res.status(200).json({
        sucesso: true,
        mensagem: 'Login realizado com sucesso',
        dados: resultado
      });
    } catch (error) {
      next(error);
    }
  }
}

export default new AuthController();
