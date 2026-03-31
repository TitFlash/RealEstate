import Favorite from "../models/Favorite.js";

const toggleFavorite = async (userId, propertyId) => {

  const existing = await Favorite.findOne({
    user: userId,
    property: propertyId
  });

  if (existing) {
    await existing.deleteOne();
    return { message: "Removed from favorites" };
  }

  return await Favorite.create({
    user: userId,
    property: propertyId
  });
};

const getMyFavorites = async (userId) => {
  return await Favorite.find({ user: userId }).populate("property");
};

export default { toggleFavorite, getMyFavorites };