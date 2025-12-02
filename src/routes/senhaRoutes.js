import express from 'express';
import SenhaController from '../controllers/SenhaController.js';
import { autenticar, autorizar } from '../middlewares/auth.js';
import { retirarSenhaValidator, chamarSenhaValidator, idValidator } from '../validators/senhaValidator.js';
import { validate } from '../middlewares/validate.js';

const router = express.Router();

router.post('/retirar', retirarSenhaValidator, validate, SenhaController.retirarSenha);

router.get('/', SenhaController.buscarTodas);

router.get('/aguardando', SenhaController.buscarAguardando);

router.get('/estatisticas', SenhaController.obterEstatisticas);

router.get('/:id', idValidator, validate, SenhaController.buscarPorId);

router.post('/chamar', autenticar, autorizar('atendente', 'medico', 'admin'), chamarSenhaValidator, validate, SenhaController.chamarProximaSenha);

router.put('/:id/chamar', autenticar, autorizar('atendente', 'medico', 'admin'), idValidator, chamarSenhaValidator, validate, SenhaController.chamarSenhaEspecifica);

router.put('/:id/atender', autenticar, autorizar('medico', 'admin'), idValidator, validate, SenhaController.atenderSenha);

router.delete('/:id', autenticar, autorizar('admin'), idValidator, validate, SenhaController.cancelarSenha);

export default router;
