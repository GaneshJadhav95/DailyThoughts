const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../controllers/auth-controller");

const {
    createUserSchema,
    loginUserSchema
} = require("../validators/auth-validator");

const validateMiddleware = require("../middlewares/validate-middleware");
const asyncHandler = require("../utils/asyncHandler");

router.post(
    "/register",
    validateMiddleware(createUserSchema),
    asyncHandler(registerUser)
);

router.post(
    "/login",
    validateMiddleware(loginUserSchema),
    asyncHandler(loginUser)
);

module.exports = router;