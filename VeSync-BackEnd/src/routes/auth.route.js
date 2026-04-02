const express = require ("express");

const authRouter = express.Router();
const {protect} = require("../middleware/auth.middleware")

const {
    registerUser,
    loginUser,
    logoutUser

} = require("../controllers/auth.controller")

authRouter.post('/register',registerUser);

authRouter.post('/login',loginUser);

authRouter.post('/logout', protect, logoutUser);

module.exports = authRouter;