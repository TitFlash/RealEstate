import newsService from "../services/newsService.js";

export const getNews = async (req, res) => {
  try {
    const data = await newsService.getAllNews();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get news" });
  }
};

export const getNewsDetail = async (req, res) => {
  try {
    const data = await newsService.getNewsById(req.params.id);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to get news detail" });
  }
};

export const createNews = async (req, res) => {
  try {
    const data = await newsService.createNews(req.body, req.user._id);
    res.status(201).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Create news failed" });
  }
};

export const updateNews = async (req, res) => {
  try {
    const data = await newsService.updateNews(req.params.id, req.body);
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Update news failed" });
  }
};

export const deleteNews = async (req, res) => {
  try {
    await newsService.deleteNews(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Delete news failed" });
  }
};