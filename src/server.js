import dotenv from 'dotenv';
import app from './app.js';
import connectDB from './config/database.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

connectDB();

app.listen(PORT, () => {
  console.log(`\n${'='.repeat(50)}`);
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`Ambiente: ${process.env.NODE_ENV || 'development'}`);
  console.log(`\nEndpoints disponíveis:`);
  console.log(`- API: http://localhost:${PORT}/`);
  console.log(`- Painel: http://localhost:${PORT}/painel`);
  console.log(`- Auth: http://localhost:${PORT}/api/auth`);
  console.log(`- Senhas: http://localhost:${PORT}/api/senhas`);
  console.log(`- Usuários: http://localhost:${PORT}/api/usuarios`);
  console.log(`${'='.repeat(50)}\n`);
});

process.on('unhandledRejection', (err) => {
  console.error('Erro não tratado:', err);
  process.exit(1);
});
