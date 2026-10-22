const userModel = require('../models/user-model');
const {hashPassword} = require('../utils/hash');
const {generateToken} = require('../utils/jwt');

const registerUser = async (req, res) => {
    const {name, email, contact, password} = req.validatedBody;

    const existingUser = await userModel.findUserByEmail(email);

    if (existingUser) {
        return res.status(400).json({message: 'User already exists'});
    }

    const hashedPassword = await hashPassword(password);
    const userId = await userModel.createUser(name, email, contact, hashedPassword);

    res.status(201).json({message: 'User created successfully'});
};

const loginUser = async (req, res) => {
    const {email, password} = req.validatedBody;

    const user = await userModel.findUserByEmail(email);

    if (!user) {
        return res.status(400).json({message: 'Invalid email or password'});
    }

    const isPasswordValid = await userModel.verifyPassword(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).json({message: 'Invalid email or password'});
    }

    const token = generateToken({id: user.id, email: user.email});

    res.json({message: 'Login successful', token});
};

module.exports = {
    registerUser,
    loginUser
}