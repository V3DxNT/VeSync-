const Conversation = require("../models/conversation.model");

const fetchUserConvo =  async (req,res) => {
    const user = req.user;

    try{
        const userId = user._id;

        const convo = await Conversation.find({
            participants: userId 
        })
        .sort({ updatedAt: -1 }) 
        .populate("participants", "username profilePic email");

        const mappedConvo = convo.map(c => {
            const raw = c.toObject();
            if (!raw.isGroup) {
                const otherUser = raw.participants.find(p => p._id.toString() !== userId.toString());
                if (otherUser) {
                    raw.groupName = otherUser.username;
                    raw.avatar = otherUser.profilePic;
                }
            }
            return raw;
        });

        return res.status(200).json({
            success : true,
            message : "Fetched Conversations of User",
            user,
            convo: mappedConvo
        });

    }catch(e){
        console.log("Failed to Fetch Chats");
        return res.status(404).json({
            success : false,
            message : "Failed to Fetch Conversations of User"
        })
    }

}

module.exports = { fetchUserConvo };