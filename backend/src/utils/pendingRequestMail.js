const pendingRequestEmail = (userName, pendingCount) => {
  return `<!DOCTYPE html>
<html lang="en">
  <body style="Margin:0;padding:0;background-color:#f6f9fc;">
    <center style="width:100%;background-color:#f6f9fc;">
      <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background-color:#f6f9fc;">
        <tr>
          <td align="center" style="padding:24px 12px;">
            <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="600" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;">
              <tr>
                <td align="center" style="padding:24px;">
                  <!-- Optional logo -->
                  <!-- <img src="https://logoforemails.vercel.app/onlylogo.png/" width="120" alt="Dev Tinder" style="display:block;border:0;outline:none;text-decoration:none;"> -->
                  <h1 style="margin:16px 0 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:1.3;color:#111111;">
                    You Have Pending Requests!
                  </h1>
                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#555555;">
                    Hi <strong>${userName}</strong>, 👋
                  </p>
                  <p style="margin:12px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#555555;">
                    You currently have <strong>${pendingCount}</strong> pending connection request${pendingCount > 1 ? "s" : ""}.
                  </p>
                  <p style="margin:12px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#555555;">
                    Don’t leave your fellow developers waiting — review them now!
                  </p>

                  <!-- CTA -->
                  <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:24px auto 8px auto;">
                    <tr>
                      <td align="center" bgcolor="#FFD60A" style="border-radius:6px;">
                        <a href="https://devtinder896.vercel.app/requests" target="_blank"
                           style="display:inline-block;padding:12px 24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#000000;text-decoration:none;">
                          Review Requests
                        </a>
                      </td>
                    </tr>
                  </table>

                  <!-- Divider -->
                  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:24px 0;">
                    <tr><td style="border-top:1px solid #eeeeee;height:1px;line-height:1px;font-size:0;">&nbsp;</td></tr>
                  </table>

                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#888888;">
                    Need help? Email us at
                    <a href="mailto:devtinder896@gmail.com" style="color:#111111;text-decoration:underline;">devtinder896@gmail.com</a>.
                  </p>
                </td>
              </tr>
              <tr>
                <td align="center" style="background:#fafafa;padding:12px;">
                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#999999;">
                    © ${new Date().getFullYear()} devTinder. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </center>
  </body>
</html>`;
};

module.exports = pendingRequestEmail;
