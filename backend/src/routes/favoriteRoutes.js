import express from "express";
import {
  toggleFavorite,
  getMyFavorites,
} from "../controllers/favoriteController.js";

import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, toggleFavorite);
router.get("/", protect, getMyFavorites);

export default router;