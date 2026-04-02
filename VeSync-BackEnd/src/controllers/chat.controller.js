const User = require("../models/user.model");
const Conversation = require("../models/conversation.model");
const Message = require("../models/message.model");

const fetchChatHistory = async (req, res) => {
    const user = req.user;
    const { conversationId } = req.params;
    try {
        const conversation = await Conversation.findById(conversationId);
        if (!conversation || !conversation.participants.some(id => id.equals(user._id))) {
            return res.status(403).json({ message: "Access denied to this chat" });
        }

        const chats = await Message.find({ conversationId })
            .sort({ createdAt: 1 })
            .populate("senderId", "username profilePic");

        return res.status(200).json({ success: true, chats });
    } catch (e) {
        return res.status(500).json({ message: "Error fetching history" });
    }
};

const getAvailableUsers = async (req, res) => {
    try {
        const currentUserId = req.user._id;
        const existingConversations = await Conversation.find({ participants: currentUserId });
        
        const existingContactIds = existingConversations.flatMap(chat => 
            chat.participants.filter(id => id.toString() !== currentUserId.toString())
        );

        const users = await User.find({
            _id: { $nin: [...existingContactIds, currentUserId] }
        }).select("username _id");

        res.status(200).json({ success: true, users });
    } catch (error) {
        res.status(500).json({ error: "Internal server error" });
    }
};

const createConversation = async (req, res) => {
    const { participantId } = req.body;
    const currentUserId = req.user._id;

    try {
        if (!participantId) return res.status(400).json({ message: "User ID required" });

        let convo = await Conversation.findOne({
            participants: { $all: [currentUserId, participantId] },
            isGroup: false
        });

        if (!convo) {
            convo = await Conversation.create({
                participants: [currentUserId, participantId],
                groupName: "" 
            });
            await convo.populate("participants", "username profilePic email");
        } else {
            await convo.populate("participants", "username profilePic email");
        }

        const raw = convo.toObject();
        if (!raw.isGroup) {
            const otherUser = raw.participants.find(p => p._id.toString() !== currentUserId.toString());
            if (otherUser) {
                raw.groupName = otherUser.username;
                raw.avatar = otherUser.profilePic;
            }
        }

        res.status(200).json({ success: true, convo: raw });
    } catch (error) {
        res.status(500).json({ message: "Error starting conversation" });
    }
};

module.exports = { fetchChatHistory, getAvailableUsers, createConversation };