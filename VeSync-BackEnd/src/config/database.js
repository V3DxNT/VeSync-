const mongoose = require("mongoose");

const ConnectDB = async () => {
    try{

        await mongoose.connect(process.env.MONGO_URL);
        console.log("Database Connected");

    }catch(err){

        console.log("Connection Failed ",err);
        process.exit(1);
    }

}

module.exports = ConnectDB;