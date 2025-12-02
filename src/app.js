import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { errorHandler, notFound } from './middlewares/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import usuarioRoutes from './routes/usuarioRoutes.js';
import senhaRoutes from './routes/senhaRoutes.js';
import painelRoutes from './routes/painelRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.json({
    sucesso: true,
    mensagem: 'API de Gerenciamento de Senhas - Consultório Médico',
    versao: '1.0.0',
    endpoints: {
      autenticacao: {
        registrar: 'POST /api/auth/registrar',
        login: 'POST /api/auth/login'
      },
      usuarios: {
        criar: 'POST /api/usuarios (requer: admin)',
        listar: 'GET /api/usuarios (requer: admin)',
        buscar: 'GET /api/usuarios/:id (requer: admin)',
        atualizar: 'PUT /api/usuarios/:id (requer: admin)',
        deletar: 'DELETE /api/usuarios/:id (requer: admin)'
      },
      senhas: {
        retirar: 'POST /api/senhas/retirar (público)',
        listar: 'GET /api/senhas (público)',
        buscar: 'GET /api/senhas/:id (público)',
        aguardando: 'GET /api/senhas/aguardando (público)',
        estatisticas: 'GET /api/senhas/estatisticas (público)',
        chamarProxima: 'POST /api/senhas/chamar (requer: atendente, medico, admin)',
        chamarEspecifica: 'PUT /api/senhas/:id/chamar (requer: atendente, medico, admin)',
        atender: 'PUT /api/senhas/:id/atender (requer: medico, admin)',
        cancelar: 'DELETE /api/senhas/:id (requer: admin)'
      },
      painel: {
        visualizar: 'GET /painel (template PUG)'
      }
    },
    roles: {
      admin: 'Acesso total ao sistema',
      atendente: 'Pode chamar senhas',
      medico: 'Pode chamar e atender senhas'
    }
  });
});

app.use('/painel', painelRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/senhas', senhaRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
