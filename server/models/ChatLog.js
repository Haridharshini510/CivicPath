import mongoose from "mongoose";

const chatLogSchema = new mongoose.Schema(
  {
    userQuestion: {
      type: String,
      required: true,
      trim: true,
    },
    retrievedSources: [
      {
        title: String,
        url: String,
        sourceName: String,
        category: String,
        relevanceScore: Number,
      },
    ],
    answer: {
      type: String,
      required: true,
    },
    responseTime: {
      type: Number, // milliseconds
    },
    hadContext: {
      type: Boolean,
      default: false,
    },
    sessionId: {
      type: String,
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

const ChatLog = mongoose.model("ChatLog", chatLogSchema);

export default ChatLog;