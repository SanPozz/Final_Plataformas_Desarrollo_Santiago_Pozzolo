import Joi from 'joi';

export const createTaskSchema = Joi.object({
    title: Joi.string()
        .min(3)
        .max(100)
        .required()
        .messages({
            'string.empty': 'El titulo es requerido',
            'string.min': 'El titulo debe tener al menos 3 caracteres',
            'string.max': 'El titulo no puede tener mas de 100 caracteres',
        }),
    description: Joi.string()
        .allow('', null)
        .optional()
        .messages({
            'string.base': 'La descripcion debe ser un texto',
        }),
    priority: Joi.string()
        .allow('', null)
        .optional()
        .messages({
            'string.base': 'La prioridad debe ser un texto',
        }),
    dueDate: Joi.alternatives()
        .try(
            Joi.date().iso(),
            Joi.string().allow('', null)
        )
        .optional()
        .messages({
            'date.format': 'La fecha debe estar en formato ISO',
        }),
    completed: Joi.boolean()
        .default(false)
        .optional(),
    categoryId: Joi.number()
        .integer()
        .allow(null)
        .optional(),
});

export const updateTaskSchema = Joi.object({
    title: Joi.string()
        .min(3)
        .max(100)
        .optional()
        .messages({
            'string.min': 'El titulo debe tener al menos 3 caracteres',
            'string.max': 'El titulo no puede tener mas de 100 caracteres',
        }),
    description: Joi.string()
        .allow('', null)
        .optional(),
    priority: Joi.string()
        .allow('', null)
        .optional()
        .messages({
            'string.base': 'La prioridad debe ser un texto',
        }),
    dueDate: Joi.alternatives()
        .try(
            Joi.date().iso(),
            Joi.string().allow('', null)
        )
        .optional()
        .messages({
            'date.format': 'La fecha debe estar en formato ISO',
        }),
    completed: Joi.boolean()
        .optional(),
    categoryId: Joi.number()
        .integer()
        .allow(null)
        .optional(),
});
