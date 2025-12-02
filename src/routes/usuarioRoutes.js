import express from 'express';
import UsuarioController from '../controllers/UsuarioController.js';
import { autenticar, autorizar } from '../middlewares/auth.js';
import { criarUsuarioValidator, atualizarUsuarioValidator, idValidator } from '../validators/usuarioValidator.js';
import { validate } from '../middlewares/validate.js';

const router = express.Router();

router.use(autenticar);
router.use(autorizar('admin'));

router.post('/', criarUsuarioValidator, validate, UsuarioController.criar);

router.get('/', UsuarioController.buscarTodos);

router.get('/:id', idValidator, validate, UsuarioController.buscarPorId);

router.put('/:id', atualizarUsuarioValidator, validate, UsuarioController.atualizar);

router.delete('/:id', idValidator, validate, UsuarioController.deletar);

export default router;
