import News from "../models/News.js";

// GET ALL NEWS
const getAllNews = async () => {
  const news = await News.find()
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });

  return news;
};

// GET NEWS DETAIL
const getNewsById = async (id) => {
  const news = await News.findById(id)
    .populate("createdBy", "name email");

  if (!news) {
    throw new Error("News not found");
  }

  return news;
};

// CREATE NEWS
const createNews = async (data, userId) => {
  const { title, content, image } = data;

  if (!title || !content) {
    throw new Error("Title and content are required");
  }

  const news = await News.create({
    title,
    content,
    image: image || "",
    createdBy: userId
  });

  return news;
};

// UPDATE NEWS
const updateNews = async (id, data) => {
  const news = await News.findByIdAndUpdate(
    id,
    data,
    { new: true }
  );

  if (!news) {
    throw new Error("News not found");
  }

  return news;
};

// DELETE NEWS
const deleteNews = async (id) => {
  const news = await News.findById(id);

  if (!news) {
    throw new Error("News not found");
  }

  await news.deleteOne();

  return { message: "News deleted" };
};

export default {
  getAllNews,
  getNewsById,
  createNews,
  updateNews,
  deleteNews
};