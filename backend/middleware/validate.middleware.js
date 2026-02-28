export const validate = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
            abortEarly: false,
            stripUnknown: true,
        });

        if (error) {
            const errors = error.details.map(detail => ({
                field: detail.path.join('.'),
                message: detail.message
            }));

            return res.status(400).json({
                error: 'Validación fallida',
                details: errors
            });
        }

        // Reemplaza req.body con los valores validados y sanitizados
        req.body = value;
        next();
    };
};
