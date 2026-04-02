const express = require("express");
const { protect } = require("../middleware/auth.middleware");
const { fetchChatHistory, getAvailableUsers, createConversation } = require("../controllers/chat.controller");

const chatRouter = express.Router();

chatRouter.get("/history/:conversationId", protect, fetchChatHistory);
chatRouter.get("/users/available", protect, getAvailableUsers);
chatRouter.post("/create", protect, createConversation); 

module.exports = chatRouter;