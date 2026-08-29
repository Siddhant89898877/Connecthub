const path = require("path");
const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const chatRoutes = require("./routes/chatRoutes");
const messageRoutes = require("./routes/messageRoutes");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const User = require("./models/userModel");

dotenv.config({ path: path.join(__dirname, "..", ".env") });

const app = express();
const PORT = process.env.PORT || 3030;
const FRONTEND_URLS = (process.env.FRONTEND_URL || "http://localhost:3000,http://localhost:3001,http://localhost:3002")
  .split(",")
  .map((url) => url.trim());

app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URLS,
    credentials: true,
  })
);

app.get("/", (req, res) => {
  res.send("ConnectHub API is running");
});

app.use("/api/user", userRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/message", messageRoutes);

app.use(notFound);
app.use(errorHandler);

const seedGuestUser = async () => {
  const exists = await User.findOne({ email: "guest@example.com" });
  if (!exists) {
    await User.create({
      name: "Guest User",
      email: "guest@example.com",
      password: "123456",
      service: "Community",
    });
    console.log("Seeded guest user: guest@example.com / 123456");
  }
};

const start = async () => {
  await connectDB();
  await seedGuestUser();

  const server = app.listen(PORT, () => {
    console.log(`ConnectHub server running on port ${PORT}`);
  });

  const io = require("socket.io")(server, {
    pingTimeout: 60000,
    cors: {
      origin: FRONTEND_URLS,
    },
  });

  io.on("connection", (socket) => {
    console.log("connected to socket.io");

    socket.on("setup", (userData) => {
      if (!userData || !userData._id) return;
      socket.join(userData._id);
      socket.emit("connected");
    });

    socket.on("join chat", (room) => {
      socket.join(room);
      console.log("User joined room: " + room);
    });

    socket.on("new message", (newMessageRecieved) => {
      const chat = newMessageRecieved.chat;
      if (!chat || !chat.users) return console.log("chat.users not defined");

      chat.users.forEach((user) => {
        if (user._id == newMessageRecieved.sender._id) return;
        socket.in(user._id).emit("message recieved", newMessageRecieved);
      });
    });

    socket.on("typing", (room) => socket.in(room).emit("typing"));
    socket.on("stop typing", (room) => socket.in(room).emit("stop typing"));

    socket.on("disconnect", () => {
      console.log("USER DISCONNECTED");
    });
  });
};

start();
