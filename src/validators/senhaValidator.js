import { body, param } from 'express-validator';

export const retirarSenhaValidator = [
  body('tipo')
    .optional()
    .isIn(['normal', 'prioritaria', 'urgencia'])
    .withMessage('Tipo deve ser: normal, prioritaria ou urgencia'),

  body('nomePaciente')
    .trim()
    .notEmpty()
    .withMessage('Nome do paciente é obrigatório')
    .isLength({ min: 3 })
    .withMessage('Nome do paciente deve ter no mínimo 3 caracteres'),

  body('cpfPaciente')
    .trim()
    .notEmpty()
    .withMessage('CPF do paciente é obrigatório')
    .matches(/^\d{11}$/)
    .withMessage('CPF deve conter exatamente 11 dígitos numéricos'),

  body('observacoes')
    .optional()
    .trim()
];

export const chamarSenhaValidator = [
  body('guiche')
    .notEmpty()
    .withMessage('Guichê é obrigatório')
    .isInt({ min: 1 })
    .withMessage('Guichê deve ser um número inteiro maior que 0')
];

export const idValidator = [
  param('id')
    .isMongoId()
    .withMessage('ID inválido')
];
