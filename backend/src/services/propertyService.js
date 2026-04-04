import Property from "../models/Property.js";

const buildLocation = ({
  streetAddress = "",
  ward = "",
  district = "",
  city = "TP. Hồ Chí Minh"
}) => {
  return [streetAddress, ward, district, city].filter(Boolean).join(", ");
};

const getAllProperties = async (query) => {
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
  } = query;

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

  return await Property.find(filter)
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
};

const getMyProperties = async (userId) => {
  return await Property.find({ createdBy: userId })
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
};

const getPropertyById = async (id) => {
  const property = await Property.findById(id).populate("createdBy", "name email");

  if (!property) {
    throw new Error("Property not found");
  }

  return property;
};

const createProperty = async (data, user) => {
  const payload = {
    ...data,
    city: data.city || "TP. Hồ Chí Minh",
    createdBy: user._id
  };

  payload.location = buildLocation(payload);

  const newData = new Property(payload);
  const saved = await newData.save();

  return await Property.findById(saved._id).populate("createdBy", "name email");
};

const updateProperty = async (id, data, user) => {
  const property = await Property.findById(id);

  if (!property) {
    throw new Error("Property not found");
  }

  const isOwner = property.createdBy?.toString() === user._id.toString();
  const isAdmin = user.role === "admin";

  if (!isOwner && !isAdmin) {
    const err = new Error("Access denied");
    err.statusCode = 403;
    throw err;
  }

  const nextData = {
    ...data,
    streetAddress: data.streetAddress ?? property.streetAddress,
    ward: data.ward ?? property.ward,
    district: data.district ?? property.district,
    city: data.city ?? property.city
  };

  nextData.location = buildLocation(nextData);

  return await Property.findByIdAndUpdate(id, nextData, {
    new: true,
    runValidators: true
  }).populate("createdBy", "name email");
};

const deleteProperty = async (id, user) => {
  const property = await Property.findById(id);

  if (!property) {
    throw new Error("Property not found");
  }

  const isOwner = property.createdBy?.toString() === user._id.toString();
  const isAdmin = user.role === "admin";

  if (!isOwner && !isAdmin) {
    const err = new Error("Access denied");
    err.statusCode = 403;
    throw err;
  }

  await property.deleteOne();
  return { message: "Deleted successfully" };
};

export default {
  getAllProperties,
  getMyProperties,
  getPropertyById,
  createProperty,
  updateProperty,
  deleteProperty
};