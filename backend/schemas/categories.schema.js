import Joi from "joi";

export const createCategorySchema = Joi.object({
    name: Joi.string()
        .min(3)
        .max(50)
        .required()
        .messages({
            'string.empty': 'El nombre de la categoria es requerido',
            'string.min': 'El nombre de la categoria debe tener al menos 3 caracteres',
            'string.max': 'El nombre de la categoria no puede tener mas de 50 caracteres',
        }),
});

