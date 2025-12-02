export const errorHandler = (err, req, res, next) => {
  console.error('Erro:', err);

  if (err.name === 'ValidationError') {
    const erros = Object.values(err.errors).map(e => e.message);
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Erro de validação',
      erros
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'ID inválido'
    });
  }

  if (err.code === 11000) {
    const campo = Object.keys(err.keyPattern)[0];
    return res.status(400).json({
      sucesso: false,
      mensagem: `${campo} já está em uso`
    });
  }

  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'Token inválido'
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      sucesso: false,
      mensagem: 'Token expirado'
    });
  }

  const statusCode = err.statusCode || 500;
  const mensagem = err.message || 'Erro interno do servidor';

  res.status(statusCode).json({
    sucesso: false,
    mensagem,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

export const notFound = (req, res, next) => {
  res.status(404).json({
    sucesso: false,
    mensagem: 'Rota não encontrada'
  });
};
