require("dotenv").config();
const http = require("http")

const express = require("express");
const rateLimit = require("express-rate-limit");
const cookieparser = require("cookie-parser");
const cors= require("cors");
const helmet =require("helmet")

const initSocket = require("./socket/socket.handler")

const app = express();
app.use(express.json());

app.set('trust proxy', 1);

app.use(cors({
    origin: true,   
    credentials: true, 
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));

app.use(cookieparser());

app.use(rateLimit({
    windowMs: 15 * 60 * 1000, 
    max: 100, 
    standardHeaders: true, 
    legacyHeaders: false, 
    message: "Too many requests from this IP, please try again after 15 minutes"
}));

app.use(helmet());




const server = http.createServer(app);

initSocket(server);

app.use("/api/auth", require("./routes/auth.route"))
app.use("/api/user", require("./routes/user.route"))
app.use("/api/home", require("./routes/home.route"));
app.use("/api/chat", require("./routes/chat.route"));
app.use("/api/ai", require("./routes/ai.route"));


module.exports = server;