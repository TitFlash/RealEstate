import Property from "../models/Property.js";

const getAllProperties = async () => {
  return await Property.find();
};

const createProperty = async (data) => {
  const newProperty = new Property(data);
  return await newProperty.save();
};

export default {
  getAllProperties,
  createProperty
};