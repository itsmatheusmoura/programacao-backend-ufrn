import jwt from 'jsonwebtoken';
import UsuarioRepository from '../repositories/UsuarioRepository.js';

export const autenticar = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Não autorizado. Token não fornecido'
      });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const usuario = await UsuarioRepository.buscarPorId(decoded.id);

      if (!usuario) {
        return res.status(401).json({
          sucesso: false,
          mensagem: 'Usuário não encontrado'
        });
      }

      if (!usuario.ativo) {
        return res.status(401).json({
          sucesso: false,
          mensagem: 'Usuário inativo'
        });
      }

      req.usuario = {
        id: usuario._id,
        nome: usuario.nome,
        email: usuario.email,
        role: usuario.role
      };

      next();
    } catch (error) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Token inválido ou expirado'
      });
    }
  } catch (error) {
    next(error);
  }
};

export const autorizar = (...roles) => {
  return (req, res, next) => {
    if (!req.usuario) {
      return res.status(401).json({
        sucesso: false,
        mensagem: 'Não autorizado'
      });
    }

    if (!roles.includes(req.usuario.role)) {
      return res.status(403).json({
        sucesso: false,
        mensagem: 'Acesso negado. Você não tem permissão para acessar este recurso'
      });
    }

    next();
  };
};
