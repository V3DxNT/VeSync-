// This is for Changing Password or Changing Profile Picture.

const express = require ("express");

const userRouter = express.Router();
const {protect} = require("../middleware/auth.middleware")

const {
    getMe,
    updateProfile, 
    updatePassword, 
    deleteAccount 
} = require("../controllers/user.controller");

userRouter.get('/me', protect, getMe);

userRouter.post('/update/profile', protect, updateProfile);

userRouter.post('/update/pswd',  protect, updatePassword);

userRouter.post("/delete", protect, deleteAccount);

module.exports = userRouter;