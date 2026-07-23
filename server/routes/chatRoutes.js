// server/routes/chatRoutes.js
import express from "express";
import { chatWithOllama } from "../controllers/chatController.js";

const router = express.Router();

// POST /api/chat
router.post("/AI", chatWithOllama);

export default router;
