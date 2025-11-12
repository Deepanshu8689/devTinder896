const mongoose = require("mongoose");
const mailSender = require("../utils/mailSender");
const otpVerification = require("../utils/otpVerification");

const otpSchema = mongoose.Schema({
  emailId: {
    type: String,
    reqired: true,
  },

  otp: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    expires: 5 * 60,
  },
});

async function sendVerificationMail(emailId, otp) {
  try {
    const mailResponse = await mailSender(
      emailId,
      "Account Verification from devTinder",
      otpVerification(otp)
    );
    console.log("mail send of otp", mailResponse);
  } catch (error) {
    console.log("error occured while sending mail", error);
    throw error;
  }
}

otpSchema.pre("save", async function (next) {
  if (this.isNew) {
    await sendVerificationMail(this.emailId, this.otp);
  }
  next();
});

module.exports = mongoose.model("OTP", otpSchema);
