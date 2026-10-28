const validateMiddleware = (schema) => {
    return (req, res, next) => {
        const { error, value } = schema.validate(req.body, {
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

        // Store the validated and converted request body
        req.validatedBody = value;

        return next();
    };
};

module.exports = validateMiddleware;