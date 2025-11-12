const express = require("express");
const authRouter = express.Router();
const { validatingSignup } = require("../utils/validation");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const validator = require("validator");
const jwt = require("jsonwebtoken");
const mailSender = require("../utils/mailSender");
const signupSuccessfull = require("../utils/signupSuccessfull");
const user = require("../models/user");
const otpGenerator = require("otp-generator");
const OTP = require("../models/OTP");

authRouter.post("/sendOTP", async (req, res) => {
  try {
    const { emailId } = req.body;
    const existingUser = await user.findOne({ emailId });
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User Already exists",
      });
    }

    var otp = otpGenerator.generate(6, {
      upperCaseAlphabets: false,
      lowerCaseAlphabets: false,
      specialChars: false,
    });

    let result = await OTP.findOne({ otp });

    while (result) {
      otp = otpGenerator.generate(6, {
        upperCaseAlphabets: false,
        lowerCaseAlphabets: false,
        specialChars: false,
      });
    }

    const otpBody = await OTP.create({ emailId, otp });

    res.status(200).json({
      success: true,
      otp,
      message: "otp generated successfully",
    });
  } catch (error) {
    console.log("error in sendOTP controller", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

authRouter.post("/verifyOTP", async (req, res) => {
  try {
    const { emailId, enteredOTP } = req.body;
    console.log('req: ', req.body);

    const generatedOtp = await OTP.findOne({ emailId }).sort({createdAt: -1});
    console.log(generatedOtp.otp);

    if (!generatedOtp) {
      return res.status(404).json({
        message: "No OTP found",
      });
    }

    if (generatedOtp.otp == enteredOTP) {
      return res.status(200).json({
        success: true,
        message: "OTP verified successfully",
      });
    } else {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }
  } catch (error) {
    console.error("Error verifying OTP:", error);
    return res.status(500).json({ success: false, message: "Server error" });
  }
});

authRouter.post("/signup", async (req, res) => {
  try {
    // validating the daata
    validatingSignup(req);

    const { firstName, lastName, emailId, password } = req.body;

    // encrypt the password
    const passwordHash = await bcrypt.hash(password, 10);

    const user = await User.create({
      firstName,
      lastName,
      emailId,
      password: passwordHash,
    });

    const token = await jwt.sign({ _id: user._id }, "Dev@Tinder8689", {
      expiresIn: "1d",
    });
    console.log(token);
    // send in cookie
    res.cookie("token", token, {
      expires: new Date(Date.now() + 8 * 3600000), // cookie will be removed after 8 hours
    });

    await mailSender(
      emailId,
      "Welcome to Dev Tinder 🚀",
      signupSuccessfull(emailId)
    );

    return res.json({
      success: true,
      message: "User signed up successfully",
      user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Error in signup" + error.message,
    });
  }
});

authRouter.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!emailId || !password) {
      throw new Error(": All fields are mandatory");
    }

    if (!validator.isEmail(emailId)) {
      // console.log('hello');
      throw new Error(": Not a valid email");
    }

    const user = await User.findOne({ emailId: emailId });
    if (!user) {
      throw new Error("Invalid Credentials");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (isPasswordValid) {
      // create jwt
      const token = await jwt.sign({ _id: user._id }, "Dev@Tinder8689", {
        expiresIn: "1d",
      });
      console.log(token);
      // send in cookie
      res.cookie("token", token, {
        expires: new Date(Date.now() + 8 * 3600000), // cookie will be removed after 12 hours
      });

      res.send(user);
    } else {
      throw new Error(": Invalid Credentials");
    }
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: "Error in login" + error.message,
    });
  }
});

authRouter.post("/logout", async (req, res) => {
  res.cookie("token", null, {
    expires: new Date(Date.now()),
  });
  res.send("logout successfull");
});

module.exports = authRouter;
