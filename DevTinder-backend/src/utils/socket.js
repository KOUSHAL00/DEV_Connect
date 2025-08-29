const { Server } = require("socket.io");
const { Chat } = require("../models/chat");
const mongoose = require("mongoose");

const initializeSocket = (server) => {
  
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    },
  });

  // Store active connections
  const activeUsers = new Map();

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    // Handle joining a chat
    socket.on("joinChat", ({ userId, targetUserId }) => {
      if (!userId || !targetUserId) return;
      
      // Create unique room ID for the chat (sorted to ensure consistency)
      const participants = [userId, targetUserId].sort();
      const roomId = `chat_${participants.join('_')}`;
      
      // Join the chat room
      socket.join(roomId);
      
      // Store user information
      activeUsers.set(socket.id, { userId, currentRoom: roomId });
      
      console.log(`User ${userId} joined chat with ${targetUserId} in room ${roomId}`);
    });

    // Handle sending messages - now just for notification, not for saving
    socket.on("sendMessage", async ({ userId, targetUserId, text }) => {
      if (!userId || !targetUserId || !text || !text.trim()) return;

      try {
        // Create unique room ID (same logic as above)
        const participants = [userId, targetUserId].sort();
        const roomId = `chat_${participants.join('_')}`;

        // Get user info to send with notification
        // We don't save the message here anymore - that's done via HTTP POST
        const user = await mongoose.model('User').findById(userId).select('firstName lastName');
        
        if (!user) {
          console.error("User not found:", userId);
          return;
        }

        // Emit message to the other user in the room
        // This is just a notification now, actual saving is done via HTTP
        socket.to(roomId).emit("messageReceived", {
          firstName: user.firstName,
          lastName: user.lastName,
          text: text,
          senderId: userId,
          timestamp: new Date()
        });
      } catch (error) {
        console.error("Error sending message notification:", error);
        socket.emit("error", { message: "Failed to send message notification" });
      }
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      // Clean up user data
      if (activeUsers.has(socket.id)) {
        activeUsers.delete(socket.id);
      }
      console.log("Client disconnected:", socket.id);
    });
  });

  return io;
};

module.exports = initializeSocket;