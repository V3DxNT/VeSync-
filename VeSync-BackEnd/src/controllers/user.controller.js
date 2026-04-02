const User = require("../models/user.model");
const bcrypt = require("bcryptjs");

const getMe = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");
        
        if (!user) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        res.status(200).json({ success: true, user });

    } catch (error) {
        console.log("Error in getMe:", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const updateProfile = async (req, res) => {
    try {
        const userId = req.user._id;
        const { username, profilePic } = req.body; 

        const user = await User.findById(userId);
        if (!user) return res.status(404).json({ success: false, message: "User not found" });

        if (username && username !== user.username) {
            const existingUser = await User.findOne({ username });
            if (existingUser) {
                return res.status(400).json({ success: false, message: "Username already taken" });
            }
            user.username = username;
        }

        if (profilePic) user.profilePic = profilePic;

        await user.save();

        const userResponse = user.toObject();
        delete userResponse.password;

        res.status(200).json({
            success: true,
            message: "Profile updated successfully",
            user: userResponse
        });

    } catch (error) {
        console.log("Error in updateProfile:", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};


const updatePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const userId = req.user._id;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({ success: false, message: "Please provide both current and new passwords" });
        }
        
        if (newPassword.length < 6) {
            return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
        }

        const user = await User.findById(userId);

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ success: false, message: "Incorrect current password" });
        }

        const SALT_ROUND = Number(process.env.SALT_ROUND) || 10;
        const salt = await bcrypt.genSalt(SALT_ROUND);
        user.password = await bcrypt.hash(newPassword, salt);

        await user.save();

        res.status(200).json({ success: true, message: "Password updated successfully" });

    } catch (error) {
        console.log("Error in updatePassword:", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

const deleteAccount = async (req, res) => {
    try {
        await User.findByIdAndDelete(req.user._id);
        
        res.cookie("token", "", { maxAge: 0 });

        res.status(200).json({ success: true, message: "Account deleted successfully" });
    } catch (error) {
        console.log("Error in deleteAccount:", error.message);
        res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

module.exports = { 
    getMe,
    updateProfile, 
    updatePassword, 
    deleteAccount 
};