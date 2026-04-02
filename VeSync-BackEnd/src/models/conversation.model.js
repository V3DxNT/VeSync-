const mongoose = require("mongoose");

const conversationSchema = new mongoose.Schema({
    participants : [
        {
            type: mongoose.Schema.Types.ObjectId, 
            ref: "User"
        }
    ],
    messages: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Message",
            default: []
        }
    ],
    isGroup: { 
        type: Boolean, 
        default: false 
    },
    groupName: { 
        type: String, 
        default: "" 
    },
    groupAdmin: { 
        type: mongoose.Schema.Types.ObjectId, 
        ref: "User" 
    }

},{timestamps : true})


const conversationModel = mongoose.model("Conversation", conversationSchema);

module.exports = conversationModel;