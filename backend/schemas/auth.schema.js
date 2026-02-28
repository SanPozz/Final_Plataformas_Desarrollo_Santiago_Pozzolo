import Joi from 'joi';

export const registerSchema = Joi.object({
    name: Joi.string()
        .min(3)
        .max(50)
        .required()
        .messages({
            'string.empty': 'El nombre es requerido',
            'string.min': 'El nombre debe tener al menos 3 caracteres',
            'string.max': 'El nombre no puede tener mas de 50 caracteres',
        }),
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.empty': 'El email es requerido',
            'string.email': 'Debe ser un email valido',
        }),
    password: Joi.string()
        .min(6)
        .required()
        .messages({
            'string.empty': 'La contrasena es requerida',
            'string.min': 'La contrasena debe tener al menos 6 caracteres',
        }),
});

export const loginSchema = Joi.object({
    email: Joi.string()
        .email()
        .required()
        .messages({
            'string.empty': 'El email es requerido',
            'string.email': 'Debe ser un email valido',
        }),
    password: Joi.string()
        .required()
        .messages({
            'string.empty': 'La contrasena es requerida',
        }),
});
