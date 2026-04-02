const jwt = require("jsonwebtoken")
const User = require("../models/user.model")

const protect = async (req, res, next) => { 
    let token = req.cookies.token;
    
    if (!token) {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7);
        }
    }
    
    try{
        if(!token){
            throw new Error("Invalid Token")
        }

        const tokenDecoded = jwt.verify(token, process.env.JWT_SECRET)

        const {id , email, username} = tokenDecoded

        const user = await User.findById(id);

        if(!user){
            throw new Error("Invalid User")
        }

        req.user = user;

        next()

    }catch(e){
        console.log("Failed Validation")
        return res.status(400).json({success : false , message : e.message})
    }

}

module.exports = {protect};