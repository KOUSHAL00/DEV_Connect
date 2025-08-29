import io from "socket.io-client";
import { BASE_URL } from "./constants";

// Create singleton socket instance to prevent multiple connections
let socketInstance = null;

export const createSocketConnection = () => {
  if (!socketInstance) {
    socketInstance = io(BASE_URL, { 
      withCredentials: true,
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5
    });
  }
  return socketInstance;
};