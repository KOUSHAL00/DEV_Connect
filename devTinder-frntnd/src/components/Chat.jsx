import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { createSocketConnection } from "../utils/socket";
import { useSelector } from "react-redux";
import axios from "axios";
import { BASE_URL } from "../utils/constants";

const Chat = () => {
  const { targetUserId } = useParams();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const user = useSelector((store) => store.user);
  const userId = user?._id;
  const [socket, setSocket] = useState(null);

  // Fetch existing chat messages
  const fetchChatMessages = async () => {
    try {
      const response = await axios.get(`${BASE_URL}/chat/${targetUserId}`, { withCredentials: true });
      
      // Transform messages to a consistent format
      if (response?.data?.messages && Array.isArray(response.data.messages)) {
        const chatMessages = response.data.messages.map((msg) => ({
          firstName: msg.senderId?.firstName || "Unknown",
          lastName: msg.senderId?.lastName || "User",
          text: msg.text || "",
          isSender: msg.senderId?._id === userId,
        }));
        setMessages(chatMessages);
      }
    } catch (error) {
      console.error("Error fetching chat messages:", error);
    }
  };

  // Initial fetch of messages
  useEffect(() => {
    if (targetUserId && userId) {
      fetchChatMessages();
    }
  }, [targetUserId, userId]);

  // Socket connection setup
  useEffect(() => {
    if (!userId || !targetUserId) return;

    // Create socket connection
    const newSocket = createSocketConnection();
    setSocket(newSocket);
    
    // Join chat room
    newSocket.emit("joinChat", { userId, targetUserId });

    // Listen for new messages
    newSocket.on("messageReceived", (messageData) => {
      const { firstName, lastName, text, senderId } = messageData;
      
      // Only add the message if it's from the other user
      // (Our own messages are added when we send them)
      if (senderId !== userId) {
        setMessages((prev) => [
          ...prev, 
          { 
            firstName, 
            lastName, 
            text, 
            isSender: false
          }
        ]);
      }
    });

    // Cleanup on unmount
    return () => {
      if (newSocket) {
        newSocket.disconnect();
      }
    };
  }, [userId, targetUserId]);

  // Send message handler
  const sendMessage = async () => {
    if (!newMessage.trim() || isSending) return;
    
    try {
      setIsSending(true);
      
      // First save the message using HTTP POST
      await axios.post(
        `${BASE_URL}/chat/${targetUserId}`, 
        { message: newMessage },
        { withCredentials: true }
      );
      
      // Then notify other users via socket
      if (socket) {
        socket.emit("sendMessage", { 
          userId, 
          targetUserId, 
          text: newMessage 
        });
      }
      
      // Add message to local state immediately for better UX
      setMessages((prev) => [
        ...prev,
        {
          firstName: user.firstName,
          lastName: user.lastName,
          text: newMessage,
          isSender: true,
        }
      ]);
      
      // Clear input
      setNewMessage("");
    } catch (error) {
      console.error("Failed to send message:", error);
      alert("Failed to send message. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  // Handle enter key for sending messages
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="w-3/4 mx-auto border border-gray-600 m-5 h-[70vh] flex flex-col">
      <h1 className="p-5 border-b border-gray-600">Chat</h1>
      <div className="flex-1 overflow-auto p-5">
        {messages.map((msg, index) => (
          <div key={index} className={`chat ${msg.isSender ? "chat-end" : "chat-start"}`}>
            <div className="chat-header">{msg.firstName} {msg.lastName}</div>
            <div className="chat-bubble">{msg.text}</div>
          </div>
        ))}
      </div>
      <div className="p-5 border-t border-gray-600 flex items-center gap-2">
        <input 
          value={newMessage} 
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 border border-gray-500 text-white rounded p-2" 
          placeholder="Type a message..."
          disabled={isSending}
        />
        <button 
          onClick={sendMessage} 
          disabled={!newMessage.trim() || isSending}
          className="btn btn-secondary"
        >
          {isSending ? "Sending..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default Chat;