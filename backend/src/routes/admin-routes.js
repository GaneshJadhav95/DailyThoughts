const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate-middleware");
const adminMiddleware = require("../middlewares/admin-middleware");
const asyncHandler = require("../utils/asyncHandler");

const { loginSchema } = require("../validators/admin-validator");

const {
    loginAdmin,
    getDashboard,
    getUsers
} = require("../controllers/admin-controller");

router.post(
    "/login",
    validate(loginSchema),
    asyncHandler(loginAdmin)
);

router.get(
    "/dashboard",
    adminMiddleware,
    asyncHandler(getDashboard)
);

router.get(
    "/users",
    adminMiddleware,
    asyncHandler(getUsers)
);

module.exports = router;