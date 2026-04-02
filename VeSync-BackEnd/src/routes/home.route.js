const express = require("express")

const homeRouter = express.Router();

const {protect} = require("../middleware/auth.middleware");

const {
    fetchUserConvo,

} = require("../controllers/home.controller")


homeRouter.get("/", protect, fetchUserConvo);

module.exports = homeRouter;