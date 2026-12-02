import mongoose from "mongoose";
import { v4 as uuidv4 } from "uuid";

const chatHistorySchema = new mongoose.Schema(
  {
    chatId: { type: String, default: "anon_session_8f93a" },
    messages: [{ role: { type: String }, content: { type: String } }],
  },

  { timestamps: true },
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String },
    email: { type: String, unique: true },
    password: { type: String },
    chatId: { type: String, default: uuidv4() },
    messages: [{ role: { type: String }, content: { type: String } }],
  },

  { timestamps: true },
);

export const ChatHistory = mongoose.model("Chat", chatHistorySchema);
export const User = mongoose.model("User", userSchema);
