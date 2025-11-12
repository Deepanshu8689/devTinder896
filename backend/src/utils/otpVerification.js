const otpVerification = (otp) => {
  return `<!DOCTYPE html>
<html lang="en">
  <body style="margin:0;padding:0;background-color:#ffffff;font-family:Arial,Helvetica,sans-serif;">
    <center style="width:100%;background-color:#ffffff;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#ffffff;">
        <tr>
          <td style="padding:20px;text-align:center;">
            <!-- Logo -->

            <!-- Title -->
            <p style="font-size:20px;font-weight:bold;color:#333333;margin:0 0 16px 0;">OTP Verification Email</p>

            <!-- Body -->
            <p style="font-size:16px;color:#333333;margin:0 0 12px 0;">Dear User,</p>
            <p style="font-size:16px;color:#333333;margin:0 0 16px 0;">
              Thank you for registering with <strong>Dev Tinder</strong>. To complete your registration, please use the following OTP (One-Time Password) to verify your account:
            </p>

            <!-- OTP -->
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" align="center" style="margin:20px auto;">
              <tr>
                <td bgcolor="#FFD60A" style="padding:12px 24px;border-radius:6px;">
                  <span style="font-size:20px;font-weight:bold;color:#000000;">${otp}</span>
                </td>
              </tr>
            </table>

            <!-- Info -->
            <p style="font-size:16px;color:#333333;margin:0 0 16px 0;">
              This OTP is valid for <strong>5 minutes</strong>. If you did not request this verification, please disregard this email.
              Once your account is verified, you will have access to our platform and its features.
            </p>

            <!-- Support -->
            <p style="font-size:14px;color:#999999;margin:20px 0 0 0;">
              If you have any questions, contact us at 
              <a href="mailto:devtinder896@gmail.com" style="color:#111111;text-decoration:underline;">
                devtinder896@gmail.com
              </a>. We’re here to help!
            </p>
          </td>
        </tr>
      </table>
    </center>
  </body>
</html>`;
};

module.exports = otpVerification;
