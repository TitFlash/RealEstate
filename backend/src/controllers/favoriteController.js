import favoriteService from "../services/favoriteService.js";

export const toggleFavorite = async (req, res) => {
  try {
    const { propertyId } = req.body;

    const data = await favoriteService.toggleFavorite(
      req.user._id,
      propertyId
    );

    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};

export const getMyFavorites = async (req, res) => {
  try {
    const data = await favoriteService.getMyFavorites(req.user._id);
    res.json(data);

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
};