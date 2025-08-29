const express = require("express");
const { userauth } = require("../middlewares/Auth");
const { Chat } = require("../models/chat");
const mongoose = require("mongoose");

const chatRouter = express.Router();

// Get chat between two users
chatRouter.get("/:targetUserId", userauth, async (req, res) => {
  const { targetUserId } = req.params;
  const userId = req.user._id;

  // Validate user IDs
  if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
    return res.status(400).json({ error: "Invalid target user ID" });
  }

  try {
    // Find or create chat between users
    let chat = await Chat.findOne({
      participants: { $all: [userId, targetUserId] },
    }).populate({
      path: "messages.senderId",
      select: "firstName lastName _id",
    });

    if (!chat) {
      chat = new Chat({
        participants: [userId, targetUserId],
        messages: [],
      });
      await chat.save();
    }
    
    res.json(chat);
  } catch (err) {
    console.error("Error fetching chat:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// Save a new message to chat
chatRouter.post("/:targetUserId", userauth, async (req, res) => {
  const { targetUserId } = req.params;
  const userId = req.user._id;
  const { message } = req.body;

  // Validate inputs
  if (!message || !message.trim()) {
    return res.status(400).json({ error: "Message cannot be empty" });
  }

  if (!mongoose.Types.ObjectId.isValid(targetUserId)) {
    return res.status(400).json({ error: "Invalid target user ID" });
  }

  try {
    // Find or create chat and add message
    let chat = await Chat.findOneAndUpdate(
      { participants: { $all: [userId, targetUserId] } },
      {
        $addToSet: { participants: [userId, targetUserId] }, // Ensure both participants are included
        $push: { 
          messages: { 
            senderId: userId, 
            text: message, 
            timestamp: new Date() 
          } 
        },
      },
      { new: true, upsert: true }
    ).populate({ 
      path: "messages.senderId", 
      select: "firstName lastName _id" 
    });

    res.json(chat);
  } catch (err) {
    console.error("Error saving message:", err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = chatRouter;