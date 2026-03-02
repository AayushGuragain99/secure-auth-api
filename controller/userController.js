const User = require("../model/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const register = async (req, res) => {
  const { first_Name, last_Name, email, password } = req.body;
  try {
    if (!first_Name || !last_Name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({
        success: false,
        message: "Email already exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({
      first_Name,
      last_Name,
      email,
      password: hashedPassword,
    });

    await newUser.save();
    const token = jwt.sign(
      {
        _id: newUser._id,
        first_Name: newUser.first_Name,
        last_Name: newUser.last_Name,
        email: newUser.email,
        isAdmin: newUser.isAdmin,
      },
      process.env.JWT_SECRET,
      { expiresIn: "1d" },
    );

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      token,
      newUser
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: `Error while registering user: ${error.message}`,
    });
  }
};
module.exports = {
  register,
};