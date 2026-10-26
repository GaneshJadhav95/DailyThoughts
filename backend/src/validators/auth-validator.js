
const Joi = require("joi");

const nameSchema = Joi.string()
    .trim()
    .min(3)
    .max(100)
    .pattern(/^[\p{L}][\p{L}\p{M} .'-]*$/u)
    .required()
    .messages({
        "string.empty": "Name is required",
        "string.min": "Name must be at least 3 characters",
        "string.max": "Name cannot exceed 100 characters",
        "string.pattern.base": "Name contains invalid characters",
        "any.required": "Name is required"
    });

const emailSchema = Joi.string()
    .trim()
    .lowercase()
    .email()
    .max(254)
    .required()
    .messages({
        "string.email": "Enter a valid email address",
        "string.max": "Email cannot exceed 254 characters",
        "any.required": "Email is required",
        "string.empty": "Email is required"
    });

const contactSchema = Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
        "string.pattern.base": "Enter a valid 10-digit Indian mobile number",
        "string.empty": "Contact number is required",
        "any.required": "Contact number is required"
    });

const passwordSchema = Joi.string()
    .min(8)
    .max(128)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).+$/)
    .required()
    .messages({
        "string.min": "Password must contain at least 8 characters",
        "string.max": "Password cannot exceed 128 characters",
        "string.pattern.base":
            "Password must contain lowercase, uppercase, a number, and a special character",
        "string.empty": "Password is required",
        "any.required": "Password is required"
    });

const createUserSchema = Joi.object({
    name: nameSchema,
    email: emailSchema,
    contact: contactSchema,
    password: passwordSchema
}).unknown(false);

const loginUserSchema = Joi.object({
    email: emailSchema,
    password: Joi.string()
        .min(1)
        .max(128)
        .required()
        .messages({
            "string.empty": "Password is required",
            "string.max": "Password cannot exceed 128 characters",
            "any.required": "Password is required"
        })
}).unknown(false);

// Update profile
const updateProfileSchema = Joi.object({
    name: nameSchema,
    contact: contactSchema
}).min(1).unknown(false);

// Create task
const createTaskSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(150)
        .required()
        .messages({
            "string.empty": "Task title is required",
            "string.min": "Task title must be at least 3 characters",
            "string.max": "Task title cannot exceed 150 characters",
            "any.required": "Task title is required"
        }),

    description: Joi.string()
        .trim()
        .max(2000)
        .allow("", null)
        .default(null),

    due_date: Joi.date()
        .iso()
        .allow(null)
        .default(null)
        .messages({
            "date.format": "Due date must be a valid ISO date"
        })
}).unknown(false);

// Update task status
const updateTaskStatusSchema = Joi.object({
    status: Joi.string()
        .valid("pending", "in_progress", "completed")
        .required()
        .messages({
            "any.only": "Status must be pending, in_progress, or completed",
            "any.required": "Task status is required"
        })
}).unknown(false);

// Create thought
const createThoughtSchema = Joi.object({
    title: Joi.string()
        .trim()
        .min(3)
        .max(150)
        .required()
        .messages({
            "string.empty": "Thought title is required",
            "string.min": "Title must be at least 3 characters",
            "string.max": "Title cannot exceed 150 characters",
            "any.required": "Thought title is required"
        }),

    content: Joi.string()
        .trim()
        .min(1)
        .max(10000)
        .required()
        .messages({
            "string.empty": "Thought content is required",
            "string.min": "Thought content cannot be empty",
            "string.max": "Thought content cannot exceed 10000 characters",
            "any.required": "Thought content is required"
        }),

    mood: Joi.string()
        .valid(
            "happy",
            "sad",
            "neutral",
            "angry",
            "anxious",
            "excited",
            "grateful",
            "calm"
        )
        .required()
        .messages({
            "any.only": "Select a valid mood",
            "any.required": "Mood is required"
        })
}).unknown(false);

// Pin or unpin a thought
const pinThoughtSchema = Joi.object({
    is_pinned: Joi.boolean()
        .required()
        .messages({
            "boolean.base": "is_pinned must be true or false",
            "any.required": "Pin status is required"
        })
}).unknown(false);

module.exports = {
    createUserSchema,
    loginUserSchema,
    updateProfileSchema,
    createTaskSchema,
    updateTaskStatusSchema,
    createThoughtSchema,
    pinThoughtSchema
};