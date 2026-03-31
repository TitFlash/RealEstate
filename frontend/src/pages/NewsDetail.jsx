import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getOneNews } from "../services/newsService";

function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  let role = null;
  if (token) {
    try {
      role = jwtDecode(token).role;
    } catch (err) {
      role = null;
    }
  }

  useEffect(() => {
    fetchNewsDetail();
  }, [id]);

  const fetchNewsDetail = async () => {
    try {
      const res = await getOneNews(id);
      setNews(res.data);
    } catch (err) {
      alert("Load news detail failed");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString("vi-VN");
  };

  if (loading) {
    return <h3 className="article-wrap">Loading...</h3>;
  }

  if (!news) {
    return <h3 className="article-wrap">News not found</h3>;
  }

  return (
    <div className="article-wrap">
      <button className="btn btn-primary" onClick={() => navigate("/news")}>
        ⬅ Quay lại News
      </button>

      <div style={{ height: 18 }} />

      <img
        className="article-image"
        src={news.image || "https://via.placeholder.com/1200x700"}
        alt={news.title}
      />

      <div className="card article-card">
        <div className="news-meta">
          {formatDate(news.createdAt)} • {news.createdBy?.name || "Admin"}
        </div>

        <h1 className="article-title">{news.title}</h1>

        {role === "admin" && (
          <button
            className="btn btn-blue"
            onClick={() => navigate(`/news/edit/${news._id}`)}
          >
            ✏️ Edit bài viết
          </button>
        )}

        <div style={{ height: 18 }} />

        <div className="article-content">
          {news.content
            ?.split("\n")
            .filter((line) => line.trim() !== "")
            .map((line, index) => (
              <p key={index}>{line}</p>
            ))}
        </div>
      </div>
    </div>
  );
}

export default NewsDetail;