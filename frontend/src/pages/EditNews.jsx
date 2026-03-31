import { useEffect, useState } from "react";
import { getOneNews, updateNews } from "../services/newsService";
import { useNavigate, useParams } from "react-router-dom";

function EditNews() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      load();
    }
  }, [id]);

  const load = async () => {
    try {
      const res = await getOneNews(id);
      setTitle(res.data?.title || "");
      setImage(res.data?.image || "");
      setContent(res.data?.content || "");
    } catch (err) {
      alert("Load news failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateNews(id, { title, image, content });
      alert("Updated successfully");
      navigate("/news");
    } catch (err) {
      alert("Update failed");
    }
  };

  if (loading) return <h3 className="form-shell">Loading...</h3>;

  return (
    <div className="form-shell">
      <h2 className="form-title">Chỉnh sửa bài viết</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          className="form-control"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Tiêu đề"
        />

        <input
          className="form-control"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Link ảnh"
        />

        <textarea
          className="form-control form-textarea"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Nội dung"
        />

        <button className="btn btn-blue">Update</button>
      </form>
    </div>
  );
}

export default EditNews;