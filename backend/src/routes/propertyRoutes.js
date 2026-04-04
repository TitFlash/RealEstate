import express from "express";
import {
  getProperties,
  getMyProperties,
  getPropertyDetail,
  createProperty,
  updateProperty,
  deleteProperty
} from "../controllers/propertyController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getProperties);
router.get("/my-properties", protect, getMyProperties);
router.get("/:id", getPropertyDetail);

router.post("/", protect, createProperty);
router.put("/:id", protect, updateProperty);
router.delete("/:id", protect, deleteProperty);

export default router;