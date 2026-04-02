const Conversation = require("../models/conversation.model");
const Message = require("../models/message.model");

const { Server } = require("socket.io");

const initSocket = (server) => {
  const io = new Server(server, {
    cors: {
    origin: "http://localhost:5173", 
    methods: ["GET", "POST"],
    credentials: true
  }
  });
  

  io.on("connection", (socket) => {
         const userId = socket.handshake.query.userId;
         if(!userId){
            return socket.disconnect();
         }
         socket.join(userId.toString());

    socket.on("join-room", (conversationId) => {
      if (conversationId) {
        socket.join(conversationId.toString());
      }
    });

    socket.on("typing",(conversationId)=>{
        if(conversationId){
            socket.to(conversationId.toString()).emit("typing");
        }

    })

    socket.on("sendMessage", async ({receiverId, text}) => {
        try{
            const senderId = userId;
            let conversation = await Conversation.findOne({
                participants: { $all: [senderId, receiverId] },
                isGroup: false,
            });

            
            if (!conversation) {
                conversation = await Conversation.create({
                    participants: [senderId, receiverId],
                    messages: [],
                });
            }

            socket.join(conversation._id.toString());

            let message = await Message.create({
                senderId,
                conversationId : conversation._id,
                text
            })
            conversation.messages.push(message._id);
            
            await Promise.all([conversation.save(), message.save()])
    
            io.to(senderId.toString())
              .to(receiverId.toString())
              .to(conversation._id.toString())
              .emit("new_message", message);
        }catch(err){
            console.log("Error in Sending Message");
        }
    });
  });
};

module.exports = initSocket;
