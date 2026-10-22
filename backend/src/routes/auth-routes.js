const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getUserProfile
} = require("../controllers/auth-controller");

const {
    createUserSchema,
    loginUserSchema
} = require("../validators/auth-validator");

const validateMiddleware = require("../middlewares/validate-middleware");
const authMiddleware = require("../middlewares/auth-middleware");
const asyncHandler = require("../utils/asyncHandler");
const uploadProfilePicture = require("../middlewares/upload-middleware");

router.post(
    "/register",
    uploadProfilePicture.single("profile_picture"),
    validateMiddleware(createUserSchema),
    asyncHandler(registerUser)
);

router.post(
    "/login",
    validateMiddleware(loginUserSchema),
    asyncHandler(loginUser)
);

router.get(
    "/profile",
    authMiddleware,
    asyncHandler(getUserProfile)
);

module.exports = router;