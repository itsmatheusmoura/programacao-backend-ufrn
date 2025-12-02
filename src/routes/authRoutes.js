import express from 'express';
import AuthController from '../controllers/AuthController.js';
import { registrarValidator, loginValidator } from '../validators/authValidator.js';
import { validate } from '../middlewares/validate.js';

const router = express.Router();

router.post('/registrar', registrarValidator, validate, AuthController.registrar);

router.post('/login', loginValidator, validate, AuthController.login);

export default router;
