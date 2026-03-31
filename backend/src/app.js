import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";
import propertyRoutes from "./routes/propertyRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import messageRoutes from "./routes/messageRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Real Estate API running...");
});

app.use("/api/auth", authRoutes);
app.use("/api/property", propertyRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/messages", messageRoutes);

export default app;