import express from "express";
import Property from "../models/Property.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

const buildLocation = ({
  streetAddress = "",
  ward = "",
  district = "",
  city = "TP. Hồ Chí Minh"
}) => {
  return [streetAddress, ward, district, city].filter(Boolean).join(", ");
};

// GET ALL + FILTER
router.get("/", async (req, res) => {
  try {
    const {
      listingType,
      district,
      ward,
      bedrooms,
      minPrice,
      maxPrice,
      minArea,
      maxArea,
      q
    } = req.query;

    const filter = {};

    if (listingType) filter.listingType = listingType;
    if (district) filter.district = district;
    if (ward) filter.ward = ward;
    if (bedrooms) filter.bedrooms = Number(bedrooms);

    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (minArea || maxArea) {
      filter.area = {};
      if (minArea) filter.area.$gte = Number(minArea);
      if (maxArea) filter.area.$lte = Number(maxArea);
    }

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
        { ward: { $regex: q, $options: "i" } },
        { district: { $regex: q, $options: "i" } }
      ];
    }

    const data = await Property.find(filter)
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET MY PROPERTIES
router.get("/my-properties", protect, async (req, res) => {
  try {
    const data = await Property.find({ createdBy: req.user._id })
      .populate("createdBy", "name email")
      .sort({ createdAt: -1 });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET 1
router.get("/:id", async (req, res) => {
  try {
    const data = await Property.findById(req.params.id)
      .populate("createdBy", "name email");

    if (!data) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE
router.post("/", protect, async (req, res) => {
  try {
    const payload = {
      ...req.body,
      city: req.body.city || "TP. Hồ Chí Minh",
      createdBy: req.user._id
    };

    payload.location = buildLocation(payload);

    const newData = new Property(payload);
    const saved = await newData.save();

    const populated = await Property.findById(saved._id)
      .populate("createdBy", "name email");

    res.status(201).json(populated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE
router.put("/:id", protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const isOwner =
      property.createdBy.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Access denied" });
    }

    const nextData = {
      ...req.body,
      streetAddress: req.body.streetAddress ?? property.streetAddress,
      ward: req.body.ward ?? property.ward,
      district: req.body.district ?? property.district,
      city: req.body.city ?? property.city
    };

    nextData.location = buildLocation(nextData);

    const updated = await Property.findByIdAndUpdate(
      req.params.id,
      nextData,
      { new: true }
    ).populate("createdBy", "name email");

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE
router.delete("/:id", protect, async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ message: "Property not found" });
    }

    const isOwner =
      property.createdBy.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({ message: "Access denied" });
    }

    await property.deleteOne();
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;