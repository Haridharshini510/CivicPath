import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`⚠️  MongoDB connection failed: ${err.message}`);
    console.error("   Chat logging disabled — AI responses will still work.");
  }
};

export default connectDB;