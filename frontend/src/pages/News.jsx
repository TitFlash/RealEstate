import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getNews, deleteNews } from "../services/newsService";
import { jwtDecode } from "jwt-decode";

function News() {
  const [list, setList] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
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
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await getNews();
      setList(res.data || []);
    } catch (err) {
      alert("Load news failed");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this news?")) return;

    try {
      await deleteNews(id);
      setList((prev) => prev.filter((n) => n._id !== id));
    } catch (err) {
      alert("Delete failed");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleString("vi-VN");
  };

  const shortText = (text = "", max = 140) => {
    if (text.length <= max) return text;
    return text.slice(0, max) + "...";
  };

  if (loading) {
    return <h3 className="page-container">Loading...</h3>;
  }

  if (list.length === 0) {
    return (
      <div className="page-container">
        <h2 className="section-title">📰 Tin tức</h2>
        <div className="empty-state">Chưa có bài viết nào.</div>
      </div>
    );
  }

  const featured = list[0];
  const sideNews = list.slice(1, 4);
  const otherNews = list.slice(4);

  return (
    <div className="page-container">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap"
        }}
      >
        <div>
          <h2 className="section-title">📰 Tin tức bất động sản</h2>
          <p className="section-subtitle">
            Cập nhật những thông tin mới, nổi bật và đáng chú ý của thị trường.
          </p>
        </div>

        {role === "admin" && (
          <button
            className="btn btn-green"
            onClick={() => navigate("/news/create")}
          >
            + Tạo bài viết
          </button>
        )}
      </div>

      <div className="news-top">
        <div
          className="news-featured"
          style={{
            backgroundImage: `url(${
              featured.image || "https://via.placeholder.com/1200x700"
            })`
          }}
          onClick={() => navigate(`/news/${featured._id}`)}
        >
          <div className="news-featured-overlay">
            <div className="news-meta">
              {formatDate(featured.createdAt)} • Tin tức
            </div>
            <h1 className="news-featured-title">{featured.title}</h1>
            <div>{shortText(featured.content, 180)}</div>
          </div>
        </div>

        <div className="news-side">
          {sideNews.map((item) => (
            <div
              className="news-side-item"
              key={item._id}
              onClick={() => navigate(`/news/${item._id}`)}
            >
              <div className="news-meta">
                {formatDate(item.createdAt)} • Tin tức
              </div>
              <h3 className="news-side-title">{item.title}</h3>
            </div>
          ))}
        </div>
      </div>

      {otherNews.length > 0 && (
        <>
          <h3 className="section-title" style={{ fontSize: 30 }}>
            Bài viết mới
          </h3>

          <div className="news-grid">
            {otherNews.map((item) => (
              <div className="card news-card" key={item._id}>
                <img
                  className="news-card-image"
                  src={item.image || "https://via.placeholder.com/500x300"}
                  alt={item.title}
                  onClick={() => navigate(`/news/${item._id}`)}
                />

                <div className="news-card-body">
                  <div className="news-meta">
                    {formatDate(item.createdAt)} •{" "}
                    {item.createdBy?.name || "Admin"}
                  </div>

                  <h3
                    className="news-card-title"
                    onClick={() => navigate(`/news/${item._id}`)}
                  >
                    {item.title}
                  </h3>

                  <div className="news-card-text">
                    {shortText(item.content, 120)}
                  </div>

                  <div className="news-card-actions">
                    <button
                      className="btn btn-primary"
                      onClick={() => navigate(`/news/${item._id}`)}
                    >
                      Xem chi tiết
                    </button>

                    {role === "admin" && (
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          className="btn btn-blue"
                          onClick={() => navigate(`/news/edit/${item._id}`)}
                        >
                          Edit
                        </button>

                        <button
                          className="btn btn-red"
                          onClick={() => handleDelete(item._id)}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default News;