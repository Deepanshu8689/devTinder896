const cron = require("node-cron");
const connectionRequest = require("../models/connectionRequest");
const { subDays, startOfDay, endOfDay } = require("date-fns");
const mailSender = require("./mailSender");
const pendingRequestEmail = require("./pendingRequestMail");

// Schedule a cron job to run every day at 8:00 AM
// Format: "0 8 * * *" → min hour day month dayOfWeek
cron.schedule("0 8 * * *", async () => {
  try {
    // Get the date range for today (start and end of the day)
    const today = subDays(new Date(), 0);
    const todayStart = startOfDay(today);
    const todayEnd = endOfDay(today);

    // Fetch all pending connection requests created today
    const pendingRequests = await connectionRequest
      .find({
        status: "interested", // only requests that are still pending
        createdAt: {
          $gte: todayStart,
          $lt: todayEnd,
        },
      })
      .populate("toUserID fromUserID"); // populate sender and receiver details

    // Extract unique email addresses of users who need to review requests
    const listOfEmails = [
      ...new Set(pendingRequests.map((req) => req.toUserID.emailId)),
    ];

    console.log("📩 Pending request reminder list: ", listOfEmails);

    // Loop through each user who has pending requests
    for (const email of listOfEmails) {
      try {
        // Count how many requests this user has received
        const count = pendingRequests.filter(
          (req) => req.toUserID.emailId === email
        ).length;

        // Get user details for personalization
        const user = pendingRequests.find(
          (req) => req.toUserID.emailId === email
        ).toUserID;

        // Send reminder email to the user
        await mailSender(
          email,
          `You have ${count} pending request${count > 1 ? "s" : ""}`,
          pendingRequestEmail(`${user.firstName} ${user.lastName}`, count)
        );

        console.log(`✅ Reminder sent to: ${user.firstName} ${user.lastName} (${email})`);
      } catch (error) {
        console.error(`❌ Failed to send email to ${email}:`, error.message);
      }
    }
  } catch (error) {
    console.error("❌ Cron job error:", error.message);
  }
});
