const Users = require("../models/user");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// 1. Register Controller
const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body;

        const normalizedUsername = username.toLowerCase();

        const existingUser = await Users.findOne({
            $or: [{ username: normalizedUsername }, { email }]
        });

        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "User already exists. Please try with a different email or username."
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new Users({
            username: normalizedUsername,
            email,
            password: hashedPassword,
            role: role || "user"
        });

        await newUser.save();

        return res.status(201).json({
            success: true,
            message: "User registered successfully"
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong! Please try again."
        });
    }
};

// 2. Login Controller
const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const normalizedUsername = username.toLowerCase();

        const user = await Users.findOne({ username: normalizedUsername });
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User doesn't exist in the database."
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid password. Please enter the correct password!"
            });
        }

        const accessToken = jwt.sign(
            {
                userId: user._id,
                username: user.username,
                role: user.role
            },
            process.env.JWT_SECRET_KEY,
            { expiresIn: "15m" }
        );

        return res.status(200).json({
            success: true,
            message: "Logged in successfully",
            accessToken
        });

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            success: false,
            message: "Something went wrong! Please try again."
        });
    }
};

// 3. Change Password Controller
const changePassword = async (req, res) => {
    try {
        const userId = req.userInfo.userId;
        const { oldPassword, newPassword } = req.body;

        const user = await Users.findById(userId);
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            });
        }

        const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                success: false,
                message: "Invalid old password. Please enter the correct one!"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const newHashedPassword = await bcrypt.hash(newPassword, salt);

        user.password = newHashedPassword;
        await user.save();

        return res.status(200).json({
            success: true,
            message: "Password changed successfully."
        });

    } catch (e) {
        console.error(e);
        return res.status(500).json({
            success: false,
            message: "Something went wrong! Please try again."
        });
    }
};

module.exports = {
    registerUser,
    loginUser,
    changePassword
};
