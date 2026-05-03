import express from "express";
import { handleChat, getChatStats } from "../controllers/chatController.js";

const router = express.Router();

router.post("/", handleChat);
router.get("/stats", getChatStats);

export default router;