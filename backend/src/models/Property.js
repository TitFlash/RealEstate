import mongoose from "mongoose";

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    listingType: {
      type: String,
      enum: ["sale", "rent"],
      required: true,
      default: "sale"
    },

    streetAddress: {
      type: String,
      required: true,
      trim: true
    },

    ward: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    district: {
      type: String,
      required: true,
      trim: true,
      index: true
    },

    city: {
      type: String,
      required: true,
      trim: true,
      default: "TP. Hồ Chí Minh"
    },

    location: {
      type: String,
      required: true,
      trim: true
    },

    area: {
      type: Number,
      required: true,
      min: 1
    },

    bedrooms: {
      type: Number,
      required: true,
      min: 0
    },

    description: {
      type: String,
      default: ""
    },

    image: {
      type: String,
      default: ""
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Property", propertySchema);