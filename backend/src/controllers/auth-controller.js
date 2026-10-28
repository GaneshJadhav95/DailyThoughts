const userModel = require("../models/user-model");
const { hashPassword } = require("../utils/hash");
const { generateToken } = require("../utils/jwt");

// ==================== REGISTER ====================

const registerUser = async (req, res) => {
    const body = req.validatedBody;

    if (!body) {
        return res.status(500).json({
            success: false,
            message: "Validation middleware did not provide validatedBody"
        });
    }

    const { name, email, contact, password } = body;

    const existingUser = await userModel.findUserByEmail(email);

    if (existingUser) {
        return res.status(409).json({
            success: false,
            message: "User already exists"
        });
    }

    const hashedPassword = await hashPassword(password);

    const profilePicture = req.file
        ? `uploads/profile-pictures/${req.file.filename}`
        : null;

    const userId = await userModel.createUser(
        name,
        email,
        contact,
        hashedPassword,
        profilePicture
    );

    return res.status(201).json({
        success: true,
        message: "User registered successfully",
        data: {
            id: userId,
            name,
            email,
            contact,
            profile_picture: profilePicture
        }
    });
};

// ==================== LOGIN ====================

const loginUser = async (req, res) => {
    const { email, password } = req.validatedBody;

    const user = await userModel.findUserByEmail(email);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await userModel.verifyPassword(
        password,
        user.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const token = generateToken({
        id: user.id,
        email: user.email,
        role: "user"
    });

    return res.status(200).json({
        success: true,
        message: "Login successful",
        data: {
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                contact: user.contact
            }
        }
    });
};

// ==================== GET PROFILE ====================

const getUserProfile = async (req, res) => {
    const user = await userModel.getUserProfile(req.user.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User profile not found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "User profile fetched successfully",
        data: user
    });
};

// ==================== UPDATE PROFILE ====================

const updateProfile = async (req, res) => {
    const userId = req.user.id;
    const { name, contact } = req.validatedBody;

    const existingUser = await userModel.getUserProfile(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User profile not found"
        });
    }

    // Preserve existing values when a field is omitted
    const updatedName = name ?? existingUser.name;
    const updatedContact = contact ?? existingUser.contact;

    const profilePicture = req.file
        ? `uploads/profile-pictures/${req.file.filename}`
        : null;

    await userModel.updateProfile(
        userId,
        updatedName,
        updatedContact,
        profilePicture
    );

    const user = await userModel.getUserProfile(userId);

    return res.status(200).json({
        success: true,
        message: "User profile updated successfully",
        data: user
    });
};

// ==================== CREATE TASK ====================

const createTask = async (req, res) => {
    const { title, description, due_date } = req.validatedBody;

    const taskId = await userModel.createTask(
        req.user.id,
        title,
        description ?? null,
        due_date ?? null
    );

    return res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: { id: taskId }
    });
};

// ==================== GET TASKS ====================

const getTasks = async (req, res) => {
    const tasks = await userModel.getTasks(req.user.id);

    return res.status(200).json({
        success: true,
        message: "Tasks fetched successfully",
        data: tasks
    });
};

// ==================== UPDATE TASK STATUS ====================

const updateTaskStatus = async (req, res) => {
    const { taskId } = req.params;
    const { status } = req.validatedBody;

    const affectedRows = await userModel.updateTaskStatus(
        req.user.id,
        taskId,
        status
    );

    if (affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Task not found or no changes made"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Task status updated successfully"
    });
};

// ==================== DELETE TASK ====================

const deleteTask = async (req, res) => {
    const affectedRows = await userModel.deleteTask(
        req.user.id,
        req.params.taskId
    );

    if (affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Task deleted successfully"
    });
};

// ==================== CREATE THOUGHT ====================

const createThought = async (req, res) => {
    const { title, content, mood } = req.validatedBody;

    const thoughtId = await userModel.createThought(
        req.user.id,
        title,
        content,
        mood ?? null
    );

    return res.status(201).json({
        success: true,
        message: "Thought created successfully",
        data: { id: thoughtId }
    });
};

// ==================== GET THOUGHTS ====================

const getThought = async (req, res) => {
    const thoughts = await userModel.getThought(req.user.id);

    return res.status(200).json({
        success: true,
        message: "Thoughts fetched successfully",
        data: thoughts
    });
};

// ==================== PIN / UNPIN THOUGHT ====================

const pinThought = async (req, res) => {
    const { thoughtId } = req.params;
    const { is_pinned } = req.validatedBody;

    const affectedRows = await userModel.pinThought(
        req.user.id,
        thoughtId,
        is_pinned
    );

    if (affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Thought not found or no changes made"
        });
    }

    return res.status(200).json({
        success: true,
        message: is_pinned
            ? "Thought pinned successfully"
            : "Thought unpinned successfully"
    });
};

// ==================== DELETE THOUGHT ====================

const deleteThought = async (req, res) => {
    const affectedRows = await userModel.deleteThought(
        req.user.id,
        req.params.thoughtId
    );

    if (affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Thought not found"
        });
    }

    return res.status(200).json({
        success: true,
        message: "Thought deleted successfully"
    });
};

module.exports = {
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
};