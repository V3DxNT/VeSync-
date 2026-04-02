const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/user.model");

const registerUser = async (req, res) => {
  const { username, email, password } = req.body;
  const SALT_ROUND =Number(process.env.SALT_ROUND) || 10;

  try {
    if (!username || !email || !password) {
      throw new Error("Invalid Credentials");
    }

    const userExist = await User.findOne({ $or: [{ username }, { email }] });

    if (userExist) {
      throw new Error("Invalid Request");
    }

    const passwordHash = await bcrypt.hash(password, SALT_ROUND);

    const user = await User.create({ username, email, password: passwordHash });

    const token = jwt.sign(
      { id: user._id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    const cookieOptions = {
      httpOnly: true,
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), //30 days
    };
    console.log("6")

    return res.status(200).cookie("token", token, cookieOptions).json({
      success: true,
      message: "User Created",
      token,
      user: {
        username,
        email,
      },
    });
  } catch (err) {
    console.log(err.message);
    return res.status(400).json({ success: false, message: err.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      throw new Error("Invalid Credentials");
    }

    const user = await User.findOne({ email });

    if (!user) {
      throw new Error("Invalid Credentials");
    }

    const passCheck = await bcrypt.compare(password, user.password);
    if (!passCheck) {
      throw new Error("Invalid Credentials");
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "30d" }
    );

    const cookieOptions = {
      httpOnly: true,
      expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), //30 days
    };

    return res
      .status(200)
      .cookie("token", token, cookieOptions)
      .json({
        success: true,
        message: "Log In Succesful",
        token,
        user: { id: user._id, email: user.email, username: user.username },
      });
  } catch (e) {
    console.log("Error Loggin IN");
    return res.status(400).json({ success: false, message: e.message });
  }
};

const logoutUser = async (req, res) => {
  // const token = jwt.sign({},process.env.JWT_SECRET,{expiresIn : 0}); //instead just sending a empty string in res.cookie

  const user = req.user;

  const cookieOptions = {
    httpOnly: true,
    expires: new Date(Date.now() + 0),
  };

  return res
  .status(200)
  .cookie("token", "", cookieOptions)
  .json({
    success: true,
    message: "Logged Out Successfully",
    user : {
      id : user.id,
      email : user.email,
      username : user.username 
    }
  });
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
};