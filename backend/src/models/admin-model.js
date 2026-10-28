const {db} = require("../config/db");

// Find admin for login
const findAdminByEmail = async (email) => {
    const [rows] = await db.execute(
        `SELECT id, name, email, password
         FROM admins
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] || null;
};

// Get total registered users
const getTotalUsers = async () => {
    const [rows] = await db.execute(
        "SELECT COUNT(*) AS totalUsers FROM users"
    );

    return rows[0].totalUsers;
};

// Get all users
const getAllUsers = async () => {
    const [rows] = await db.execute(
        `SELECT id, name, email, contact, profile_picture, created_at
         FROM users
         ORDER BY id DESC`
    );

    return rows;
};

module.exports = {
    findAdminByEmail,
    getTotalUsers,
    getAllUsers
};