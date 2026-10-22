
const joi = require("joi");

const createUserSchema = joi.object({
    name: joi.string()
        .trim()
        .min(3)
        .max(100)
        .pattern(/^[\p{L}][\p{L}\p{M} .'-]*$/u)
        .required()
        .messages({
            "string.empty": "Name is required",
            "string.min": "Name must be at least 3 characters long",
            "string.max": "Name must be at most 100 characters long",
            "string.pattern.base": "Name can only contain letters, spaces, and certain special characters",
            "any.required": "Name is required"
        }),

    email: joi.string()
        .trim()
        .lowercase()
        .email({ tlds: { allow: true } })
        .max(254)
        .required()
        .messages({
            "string.email": "Enter a valid email address",
            "string.max": "Email cannot exceed 254 characters",
            "string.empty": "Email is required",
            "any.required": "Email is required"
        }),

    contact: joi.string()
        .pattern(/^[6-9][0-9]{9}$/)
        .required()
        .messages({
            "string.pattern.base": "Enter a valid 10-digit Indian mobile number",
            "string.empty": "Contact number is required",
            "any.required": "Contact number is required"
        }),

    password: joi.string()
        .min(8)
        .max(128)
        .pattern(/[a-z]/)
        .pattern(/[A-Z]/)
        .pattern(/[0-9]/)
        .pattern(/[^A-Za-z0-9]/)
        .required()
        .messages({
            "string.min": "Password must contain at least 8 characters",
            "string.max": "Password cannot exceed 128 characters",
            "string.pattern.base": "Password must contain lowercase, uppercase, a number, and a special character",
            "string.empty": "Password is required",
            "any.required": "Password is required"
        })
}).unknown(false);

const loginUserSchema = joi.object({
    email: joi.string()
        .trim()
        .lowercase()
        .email({ tlds: { allow: true } })
        .max(254)
        .required()
        .messages({
            "string.email": "Enter a valid email address",
            "string.max": "Email cannot exceed 254 characters",
            "string.empty": "Email is required",
            "any.required": "Email is required"
        }),

    password: joi.string()
        .max(128)
        .required()
        .messages({
            "string.max": "Password cannot exceed 128 characters",
            "string.empty": "Password is required",
            "any.required": "Password is required"
        })
}).unknown(false);

module.exports = {
    createUserSchema,
    loginUserSchema
};