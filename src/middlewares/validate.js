import { validationResult } from 'express-validator';

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Erros de validação',
      erros: errors.array().map(err => ({
        campo: err.path,
        mensagem: err.msg
      }))
    });
  }

  next();
};
