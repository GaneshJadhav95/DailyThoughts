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
        return res.status(400).json({message: 'user not found'});
    }

    const profilePicture = req.file ? `uploads/profile-pictures/${req.file.filename}` : null;

    const user = await userModel.updateProfile(userId, name, contact, profilePicture);

    res.status(200).json({
        success: true,
        message: "User profile updated successfully",
        data: user
    });

};



const createTask = async (req, res) => {
    const userId = req.user.id;
    const { title, description, due_date } = req.validatedBody;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const task = await userModel.createTask(
        userId,
        title,
        description,
        due_date
    );

    return res.status(201).json({
        success: true,
        message: "Task created successfully"
    });
};


const updateTaskStatus = async(req, res) => {
    const userId = req.user.id;
    const status = req.validatedBody;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const task = await userModel.updateTaskStatus(
        userId,
        status
    );

    return res.status(201).json({
        success: true,
        message: "Task updated successfully"
    });
};



const deleteTask = async (req, res) => {
    const userId = req.user.id;
    const taskId = req.params.taskId;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const deletedRows = await taskModel.deleteTask(
        userId,
        taskId
    );

    if (deletedRows === 0) {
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


const getTasks = async (req, res) => {
    const userId = req.user.id;
    const getTask = await userModel.getTasks(userId);

     if(!getTask){
        return res.status(404).json({message: "User Tasks not found"});
    }

    res.status(200).json({
        success: true,
        message: "User Tasks fetched successfully"
    });
};

const createThought = async (req, res) => {
    const userId = req.user.id;
    const { title, content, mood } = req.validatedBody;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const thought = await userModel.createThought(
        userId,
        title,
        content, 
        mood
    );

    return res.status(201).json({
        success: true,
        message: "Thought created successfully"
    });
};


const deleteThought = async (req, res) => {
    const userId = req.user.id;
    const thoughtId = req.params.thoughtId;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const deletedRows = await noteModel.deleteThought(
        userId,
        thoughtId
    );

    if (deletedRows === 0) {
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


const pinThought = async (req, res) => {
    const userId = req.user.id;
    const pin = req.validatedBody;

    const existingUser = await userModel.findUserById(userId);

    if (!existingUser) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    const updatePin = await userModel.pinThought(userId, pin);

    return res.status(201).json({
        success: true,
        message: "Thought Pined successfully"
    });
};

const getThought = async (req, res) => {
    const userId = req.user.id;
    const getThought = await userModel.getThought(userId);

     if(!getThought){
        return res.status(404).json({message: "User Thought not found"});
    }

    res.status(200).json({
        success: true,
        message: "User Thoughts fetched successfully",
        data: getThought
    });
}


module.exports = {
    registerUser,
    loginUser,
    getUserProfile,
    updateProfile,
    createTask,
    updateTaskStatus,
    getTasks,
    createThought,
    pinThought,
    getThought,
    deleteTask,
    deleteThought
}