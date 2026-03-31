import propertyService from "../services/propertyService.js";

// GET ALL
export const getProperties = async (req, res) => {
  try {
    const properties = await propertyService.getAllProperties();
    res.json(properties);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// CREATE
export const createProperty = async (req, res) => {
  try {
    const saved = await propertyService.createProperty(req.body);
    res.status(201).json(saved);

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};