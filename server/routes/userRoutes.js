const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const router = express.Router();

const User = require("../models/User");

// ==========================
// Signup API
// ==========================

router.post("/signup", async (req, res) => {

  try {

    const { name, email, password } = req.body;

    // Check Email
    const userExist = await User.findOne({ email });

    if (userExist) {
      return res.json({
        success: false,
        message: "Email Already Exists"
      });
    }

    // Hash Password
    const hashPassword = await bcrypt.hash(password, 10);

    // Create User
    const user = new User({
      name,
      email,
      password: hashPassword
    });

    await user.save();

    res.json({
      success: true,
      message: "Account Created Successfully"
    });

  }

  catch (error) {

    res.json({
      success: false,
      message: error.message
    });

  }

});

// ==========================
// Login API
// ==========================

router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {

      return res.json({
        success: false,
        message: "User Not Found"
      });

    }

    const checkPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!checkPassword) {

      return res.json({
        success: false,
        message: "Wrong Password"
      });

    }

    // JWT Token

    const token = jwt.sign(

      {
        id: user._id
      },

      "hospital_secret_key",

      {
        expiresIn: "7d"
      }

    );

    res.json({

      success: true,
      message: "Login Successful",
      token

    });

  }

  catch (error) {

    res.json({

      success: false,
      message: error.message

    });

  }

});

module.exports = router;