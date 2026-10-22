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
    const profilePicture = req.file ? `uploads/profile-pictures/${req.file.filename}` : null;

    const userId = await userModel.createUser(name, email, contact, hashedPassword, profilePicture);

    res.status(201).json({message: 'User created successfully', userId});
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

const getUserProfile  = async (req, res) =>{
    const userId = req.user.id;

    const user = await userModel.getUserProfile(userId);

    if(!userId){
        return res.status(404).json({message: "User profile not found"});
    }

    res.status(200).json({
        success: true,
        message: "User profile fetched successfully",
        data: user
    });
};

const updateProfile = async (req, res) => {
    const {userId, name, contact} = req.validatedBody;

    const existingUser = await userModel.findUserById(userId);

    if(!existingUser) {
        return res.status(400).json({message: 'Invalid email or password'});
    }

    const profilePicture = req.file ? `uploads/profile-pictures/${req.file.filename}` : null;

    const user = await userModel.updateProfile(userId, name, contact, profilePicture);

    res.status(200).json({
        success: true,
        message: "User profile updated successfully",
        data: user
    });

};

module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile
}