const express = require("express");
const router = express.Router();

const validate = require("../middlewares/validate-middleware");
const authMiddleware = require("../middlewares/auth-middleware");

const {
    createTaskSchema,
    updateTaskStatusSchema,
    createThoughtSchema,
    pinThoughtSchema,
    updateProfileSchema
} = require("../validators/user-validator");

const {
    createTask,
    updateTaskStatus,
    createThought,
    pinThought,
    updateProfile
} = require("../controllers/user-controller");

router.put(
    "/profile",
    authMiddleware,
    validate(updateProfileSchema),
    updateProfile
);

router.post(
    "/tasks",
    authMiddleware,
    validate(createTaskSchema),
    createTask
);

router.patch(
    "/tasks/:taskId/status",
    authMiddleware,
    validate(updateTaskStatusSchema),
    updateTaskStatus
);

router.post(
    "/thoughts",
    authMiddleware,
    validate(createThoughtSchema),
    createThought
);

router.patch(
    "/thoughts/:thoughtId/pin",
    authMiddleware,
    validate(pinThoughtSchema),
    pinThought
);

router.delete(
    "/:thoughtId",
    authMiddleware,
    asyncHandler(deleteThought)
);

router.delete(
    "/:taskId",
    authMiddleware,
    asyncHandler(deleteTask)
);

module.exports = router;