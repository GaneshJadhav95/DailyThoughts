
const express = require("express");
const router = express.Router();

// Middlewares
const validateMiddleware = require("../middlewares/validate-middleware");
const authMiddleware = require("../middlewares/auth-middleware");
const asyncHandler = require("../utils/asyncHandler");
const upload = require("../middlewares/upload-middleware");

// Validators
const {
    registerUserSchema,
    loginUserSchema,
    updateProfileSchema,
    createTaskSchema,
    updateTaskStatusSchema,
    createThoughtSchema,
    pinThoughtSchema
} = require("../validators/auth-validator");

// Controllers
const {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile,
    createTask,
    getTasks,
    updateTaskStatus,
    deleteTask,
    createThought,
    getThought,
    pinThought,
    deleteThought
} = require("../controllers/auth-controller");


// ========================================
// Authentication Routes
// ========================================

// Register user with optional profile picture
router.post(
    "/register",
    upload.single("profilePicture"),
    validateMiddleware(registerUserSchema),
    asyncHandler(registerUser)
);

// Login user
router.post(
    "/login",
    validateMiddleware(loginUserSchema),
    asyncHandler(loginUser)
);


// ========================================
// User Profile Routes
// ========================================

// Get authenticated user's profile
router.get(
    "/profile",
    authMiddleware,
    asyncHandler(getUserProfile)
);

// Update profile with optional profile picture
router.put(
    "/profile",
    authMiddleware,
    upload.single("profilePicture"),
    validateMiddleware(updateProfileSchema),
    asyncHandler(updateProfile)
);


// ========================================
// Task Routes
// ========================================

// Create task
router.post(
    "/tasks",
    authMiddleware,
    validateMiddleware(createTaskSchema),
    asyncHandler(createTask)
);

// Get user's tasks
router.get(
    "/tasks",
    authMiddleware,
    asyncHandler(getTasks)
);

// Update task status
router.patch(
    "/tasks/:taskId/status",
    authMiddleware,
    validateMiddleware(updateTaskStatusSchema),
    asyncHandler(updateTaskStatus)
);

// Delete task
router.delete(
    "/tasks/:taskId",
    authMiddleware,
    asyncHandler(deleteTask)
);


// ========================================
// Thought Routes
// ========================================

// Create thought
router.post(
    "/thoughts",
    authMiddleware,
    validateMiddleware(createThoughtSchema),
    asyncHandler(createThought)
);

// Get user's thoughts
router.get(
    "/thoughts",
    authMiddleware,
    asyncHandler(getThought)
);

// Pin or unpin thought
router.patch(
    "/thoughts/:thoughtId/pin",
    authMiddleware,
    validateMiddleware(pinThoughtSchema),
    asyncHandler(pinThought)
);

// Delete thought
router.delete(
    "/thoughts/:thoughtId",
    authMiddleware,
    asyncHandler(deleteThought)
);


module.exports = router;