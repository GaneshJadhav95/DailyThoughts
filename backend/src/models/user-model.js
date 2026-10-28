const { db } = require("../config/db");
const bcrypt = require("bcrypt");

// ==================== USERS ====================

const findUserByEmail = async (email) => {
    const [rows] = await db.execute(
        `SELECT id, name, email, contact, password, profile_picture, created_at
         FROM users
         WHERE email = ?
         LIMIT 1`,
        [email]
    );

    return rows[0] || null;
};

const findUserById = async (userId) => {
    const [rows] = await db.execute(
        `SELECT id, name, email, contact, profile_picture, created_at
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0] || null;
};

const createUser = async (
    name,
    email,
    contact,
    hashedPassword,
    profilePicture = null
) => {
    const [result] = await db.execute(
        `INSERT INTO users
            (name, email, contact, password, profile_picture)
         VALUES (?, ?, ?, ?, ?)`,
        [name, email, contact, hashedPassword, profilePicture]
    );

    return result.insertId;
};

const verifyPassword = async (password, hashedPassword) => {
    return bcrypt.compare(password, hashedPassword);
};

// ==================== USER PROFILE ====================

const getUserProfile = async (userId) => {
    const [rows] = await db.execute(
        `SELECT id, name, email, contact, profile_picture, created_at
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [userId]
    );

    return rows[0] || null;
};

const updateProfile = async (
    userId,
    name,
    contact,
    profilePicture = null
) => {
    const [result] = await db.execute(
        `UPDATE users
         SET name = ?,
             contact = ?,
             profile_picture = COALESCE(?, profile_picture)
         WHERE id = ?`,
        [name, contact, profilePicture, userId]
    );

    return result.affectedRows;
};

// ==================== TASKS ====================

const createTask = async (
    userId,
    title,
    description,
    dueDate = null
) => {
    const [result] = await db.execute(
        `INSERT INTO tasks
            (user_id, title, description, due_date)
         VALUES (?, ?, ?, ?)`,
        [userId, title, description, dueDate]
    );

    return result.insertId;
};

const getTasks = async (userId) => {
    const [rows] = await db.execute(
        `SELECT id, title, description, due_date, status, created_at
         FROM tasks
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
    );

    return rows;
};

const updateTaskStatus = async (userId, taskId, status) => {
    const [result] = await db.execute(
        `UPDATE tasks
         SET status = ?
         WHERE id = ? AND user_id = ?`,
        [status, taskId, userId]
    );

    return result.affectedRows;
};

const deleteTask = async (userId, taskId) => {
    const [result] = await db.execute(
        `DELETE FROM tasks
         WHERE id = ? AND user_id = ?`,
        [taskId, userId]
    );

    return result.affectedRows;
};

// ==================== THOUGHTS ====================

const createThought = async (
    userId,
    title,
    content,
    mood = null
) => {
    const [result] = await db.execute(
        `INSERT INTO notes
            (user_id, title, content, mood)
         VALUES (?, ?, ?, ?)`,
        [userId, title, content, mood]
    );

    return result.insertId;
};

const getThought = async (userId) => {
    const [rows] = await db.execute(
        `SELECT id, title, content, mood, is_pinned, created_at
         FROM notes
         WHERE user_id = ?
         ORDER BY is_pinned DESC, created_at DESC`,
        [userId]
    );

    return rows;
};

const pinThought = async (userId, thoughtId, isPinned) => {
    const [result] = await db.execute(
        `UPDATE notes
         SET is_pinned = ?
         WHERE id = ? AND user_id = ?`,
        [isPinned, thoughtId, userId]
    );

    return result.affectedRows;
};

const deleteThought = async (userId, thoughtId) => {
    const [result] = await db.execute(
        `DELETE FROM notes
         WHERE id = ? AND user_id = ?`,
        [thoughtId, userId]
    );

    return result.affectedRows;
};

module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    verifyPassword,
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