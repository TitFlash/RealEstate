import propertyService from "../services/propertyService.js";

export const getProperties = async (req, res) => {
  try {
    const properties = await propertyService.getAllProperties(req.query);
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getMyProperties = async (req, res) => {
  try {
    const properties = await propertyService.getMyProperties(req.user._id);
    res.json(properties);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getPropertyDetail = async (req, res) => {
  try {
    const property = await propertyService.getPropertyById(req.params.id);
    res.json(property);
  } catch (err) {
    console.error(err);
    res.status(404).json({ message: err.message });
  }
};

export const createProperty = async (req, res) => {
  try {
    const saved = await propertyService.createProperty(req.body, req.user);
    res.status(201).json(saved);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: err.message });
  }
};

export const updateProperty = async (req, res) => {
  try {
    const updated = await propertyService.updateProperty(
      req.params.id,
      req.body,
      req.user
    );
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};

export const deleteProperty = async (req, res) => {
  try {
    const result = await propertyService.deleteProperty(req.params.id, req.user);
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(err.statusCode || 500).json({ message: err.message });
  }
};