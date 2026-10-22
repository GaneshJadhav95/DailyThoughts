const validateMiddleware = (schema) => {
    return (req, res, next) => {
        const { error } = schema.validate(req.body, {

            abortEarly: false,
            convert: true,
            stripUnknown: false
        });

        if (error) {
            return res.status(400).json({

                success: false,
                message: "Validation error",
                errors: error.details.map((item) => ({
                    field: item.path.join("."),
                    message: item.message
                }))
            });
        }

        req.validatedBody = req.body;

        next();
    }

};

module.exports = validateMiddleware;