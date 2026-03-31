import express from "express";
import {
  getNews,
  getNewsDetail,
  createNews,
  updateNews,
  deleteNews,
} from "../controllers/newsController.js";

import { protect } from "../middlewares/authMiddleware.js";
import { authorize } from "../middlewares/roleMiddleware.js";

const router = express.Router();

// USER + ADMIN
router.get("/", getNews);
router.get("/:id", getNewsDetail);

// ADMIN ONLY
router.post("/", protect, authorize("admin"), createNews);
router.put("/:id", protect, authorize("admin"), updateNews);
router.delete("/:id", protect, authorize("admin"), deleteNews);

export default router;  