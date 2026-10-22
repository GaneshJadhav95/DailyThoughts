const {db} = require('../config/db');
const bcrypt = require('bcrypt');

const findUserByEmail = async (email) => {
    const [rows] = await db.execute('SELECT * FROM users WHERE email = ?', [email]);
    return rows[0] || null;
};

const createUser = async (name, email, contact, hashedPassword) => {
    const [result] = await db.execute(
        'INSERT INTO users (name, email, contact, password) VALUES (?, ?, ?, ?)',
        [name, email, contact, hashedPassword]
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
    const [rows] = await db.execute('SELECT id, email, contact FROM users WHERE id = ? LIMIT 1', [userId]);
    return rows[0] || null;
};

module.exports = {
    findUserByEmail,
    createUser,
    userLogin,
    verifyPassword,
    getUserProfile
};