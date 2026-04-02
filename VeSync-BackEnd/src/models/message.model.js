const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    senderId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User",
        required : true,
    },
    conversationId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Conversation",
        required : true,
    },
    text : {
        type : String,
        required : true,
    }

},{timestamps : true})


const messageModel= mongoose.model("Message", messageSchema);

module.exports = messageModel;