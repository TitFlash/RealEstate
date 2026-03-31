import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  startConversation,
  getMyConversations,
  getMessages,
  sendMessage
} from "../controllers/messageController.js";

const router = express.Router();

router.post("/start/:propertyId", protect, startConversation);
router.get("/", protect, getMyConversations);
router.get("/:conversationId", protect, getMessages);
router.post("/:conversationId", protect, sendMessage);

export default router;