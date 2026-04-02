require("dotenv").config()
const connectDB = require("./src/config/database")
const server = require ("./src/app")
const PORT = process.env.PORT || 3333;

const serverStart = async () => {
    try{
        await connectDB();
        server.listen(PORT, ()=> {
            console.log("Server Started");
            console.log("IO Setup");

        })
    }catch(e){
        console.log("Failed to start the Server")
        console.log(e)
    }
}

serverStart();