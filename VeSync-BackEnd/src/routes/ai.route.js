const express = require("express");
const rateLimit = require("express-rate-limit")

const aiRouter = express.Router();


const { protect } = require("../middleware/auth.middleware");
const { generateResponse } = require("../controllers/ai.controller");

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 30, 
    standardHeaders: true, 
    legacyHeaders: false, 
    message: "Too many requests from this IP, please try again after 15 minutes"
})

aiRouter.use(limiter);

aiRouter.post("/", protect, generateResponse)

module.exports = aiRouter;