const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const adminModel = require("../models/admin-model");

// Admin login
const loginAdmin = async (req, res) => {
    const { email, password } = req.validatedBody;

    const admin = await adminModel.findAdminByEmail(email);

    if (!admin) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const isPasswordValid = await bcrypt.compare(
        password,
        admin.password
    );

    if (!isPasswordValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const token = jwt.sign(
        {
            id: admin.id,
            email: admin.email,
            role: "admin"
        },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    return res.status(200).json({
        success: true,
        message: "Admin login successful",
        data: {
            admin: {
                id: admin.id,
                name: admin.name,
                email: admin.email
            },
            token
        }
    });
};

// Get dashboard statistics
const getDashboard = async (req, res) => {
    const totalUsers = await adminModel.getTotalUsers();

    return res.status(200).json({
        success: true,
        message: "Dashboard data fetched successfully",
        data: {
            totalUsers
        }
    });
};

// Get all registered users
const getUsers = async (req, res) => {
    const users = await adminModel.getAllUsers();

    return res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: {
            totalUsers: users.length,
            users
        }
    });
};

module.exports = {
    loginAdmin,
    getDashboard,
    getUsers
};