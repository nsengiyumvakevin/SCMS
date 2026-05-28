const User = require("../models/user");
const jwt = require("jsonwebtoken");


// REGISTER
exports.register = async (req, res) => {

  try {

    const {
      username,
      email,
      password,
      role
    } = req.body;

    // check if user exists
    const existingUser = await User.findOne({
      email
    });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists"
      });
    }

    // create user (password hashed by model pre-save hook)
    const newUser = new User({
      username,
      email,
      password,
      role
    });

    await newUser.save();

    res.status(201).json({
      message: "Registered successfully",

      user: {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
      }
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};


// LOGIN
exports.login = async (req, res) => {

  try {

    const { email, password } = req.body;

    // find user
    const user = await User.findOne({
      email
    });

    // user not found
    if (!user) {

      return res.status(404).json({
        message: "User not found"
      });
    }

    // compare password
    const isMatch = await user.comparePassword(password);

    // wrong password
    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid credentials"
      });
    }

    // create token
    const token = jwt.sign(

      {
        id: user._id,
        role: user.role
      },

      process.env.JWT_SECRET,

      {
        expiresIn: "72h"
      }
    );

    // response
    res.status(200).json({

      message: "Login successful",

      token,

      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
};