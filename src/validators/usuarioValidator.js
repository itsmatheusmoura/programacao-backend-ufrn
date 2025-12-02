import { body, param } from 'express-validator';

export const criarUsuarioValidator = [
  body('nome')
    .trim()
    .notEmpty()
    .withMessage('Nome é obrigatório')
    .isLength({ min: 3 })
    .withMessage('Nome deve ter no mínimo 3 caracteres'),

  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email é obrigatório')
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),

  body('senha')
    .notEmpty()
    .withMessage('Senha é obrigatória')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter no mínimo 6 caracteres'),

  body('role')
    .optional()
    .isIn(['admin', 'atendente', 'medico'])
    .withMessage('Role deve ser: admin, atendente ou medico')
];

export const atualizarUsuarioValidator = [
  param('id')
    .isMongoId()
    .withMessage('ID inválido'),

  body('nome')
    .optional()
    .trim()
    .isLength({ min: 3 })
    .withMessage('Nome deve ter no mínimo 3 caracteres'),

  body('email')
    .optional()
    .trim()
    .isEmail()
    .withMessage('Email inválido')
    .normalizeEmail(),

  body('role')
    .optional()
    .isIn(['admin', 'atendente', 'medico'])
    .withMessage('Role deve ser: admin, atendente ou medico'),

  body('ativo')
    .optional()
    .isBoolean()
    .withMessage('Ativo deve ser um valor booleano')
];

export const idValidator = [
  param('id')
    .isMongoId()
    .withMessage('ID inválido')
];
