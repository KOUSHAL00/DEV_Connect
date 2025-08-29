const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
require("dotenv").config();
const connectDB = require("./config/database");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const http = require("http");
const initializeSocket = require("./utils/socket");

// Middleware
app.use(cors({
  // Use environment variable for client URL
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser());

// Routes
const authRouter = require("./routes/auth");
const profileRouter = require("./routes/profile");
const requestRouter = require("./routes/requests");
const userRouter = require("./routes/user");
const chatRouter = require("./routes/chat");

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', requestRouter);
app.use('/', userRouter);
app.use('/chat', chatRouter);



// Create HTTP server
const server = http.createServer(app);

// Initialize socket connection
const io = initializeSocket(server);

// Connect to database and start server
connectDB()
  .then(() => {
    console.log("Connected to DB");
    server.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  })
  .catch((err) => {
    console.log("Error connecting to DB", err);
  });