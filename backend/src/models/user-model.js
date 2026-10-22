const {db} = require('../config/db');
const bcrypt = require('bcrypt');

const findUserByEmail = async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
};

const findUserById = async (userId) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE id = ?', [userId]);
    return rows[0] || null;
};

const createUser = async (name, email, contact, hashedPassword, profilePicture = null) => {
    const [result] = await db.execute(
        'INSERT INTO users (name, email, contact, password, profile_picture) VALUES (?, ?, ?, ?, ?)',
        [name, email, contact, hashedPassword, profilePicture]
    );
    return result.insertId;
};

const userLogin = async (email, hashedPassword) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ? AND password = ?', [email, hashedPassword]);
    return rows[0] || null;
};

const verifyPassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
};

const getUserProfile = async (userId) => {
    const [rows] = await db.execute('SELECT id, email, contact,  FROM users WHERE id = ? LIMIT 1', [userId]);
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
         SET name = ?, contact = ?, profile_picture = ?
         WHERE id = ?`,
        [name, contact, profilePicture, userId]
    );

    return result.affectedRows;
};


module.exports = {
    findUserByEmail,
    findUserById,
    createUser,
    userLogin,
    verifyPassword,
    getUserProfile,
    updateProfile
};