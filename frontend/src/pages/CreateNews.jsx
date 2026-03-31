import { useState } from "react";
import { createNews } from "../services/newsService";
import { useNavigate } from "react-router-dom";

function CreateNews() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createNews({ title, content, image });
      alert("Created!");
      navigate("/news");
    } catch (err) {
      alert("Create failed");
    }
  };

  return (
    <div className="form-shell">
      <h2 className="form-title">Tạo bài viết</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          className="form-control"
          placeholder="Tiêu đề"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          className="form-control"
          placeholder="Link ảnh"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />

        <textarea
          className="form-control form-textarea"
          placeholder="Nội dung"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <button className="btn btn-green">Create</button>
      </form>
    </div>
  );
}

export default CreateNews;