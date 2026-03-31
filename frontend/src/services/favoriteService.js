import api from "../api/axios";

export const toggleFavorite = (propertyId) =>
  api.post("/favorites", { propertyId });

export const getFavorites = () =>
  api.get("/favorites");