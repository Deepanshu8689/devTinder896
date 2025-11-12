const express = require("express");
const connectDB = require("./config/database");
// const cookies = require("cookies");
const cookieParser = require("cookie-parser");
const app = express();
const cors = require("cors");
require("dotenv").config()

require("./utils/cronjob")

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());

const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");

app.use("/", authRouter);
app.use("/", profileRouter);
app.use("/", requestRouter);
app.use("/", userRouter);

connectDB()
  .then(() => {
    console.log("DB connected successfully");
    app.listen(process.env.PORT || 3000, () => {
      console.log("port is listening at 3000");
    });
  })
  .catch((error) => {
    console.error("Issue in DB connection, " + error.message);
  });
