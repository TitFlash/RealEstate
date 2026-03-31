import { useEffect, useState } from "react";
import { getProperty, updateProperty } from "../services/propertyService";
import { useNavigate, useParams } from "react-router-dom";

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    listingType: "sale",
    streetAddress: "",
    ward: "",
    district: "",
    city: "TP. Hồ Chí Minh",
    area: "",
    bedrooms: "",
    image: "",
    description: ""
  });

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const res = await getProperty(id);
      setForm(res.data);
    } catch (err) {
      alert("Load property failed");
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await updateProperty(id, {
        ...form,
        price: Number(form.price),
        area: Number(form.area),
        bedrooms: Number(form.bedrooms)
      });

      alert("Update success");
      navigate(`/property/${id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  return (
    <div className="form-shell">
      <h2 className="form-title">Chỉnh sửa bất động sản</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          className="form-control"
          name="title"
          value={form.title || ""}
          onChange={handleChange}
          placeholder="Tiêu đề"
        />

        <div className="form-row-2">
          <input
            className="form-control"
            name="price"
            type="number"
            value={form.price || ""}
            onChange={handleChange}
            placeholder="Giá"
          />

          <select
            className="form-control"
            name="listingType"
            value={form.listingType || "sale"}
            onChange={handleChange}
          >
            <option value="sale">Bán</option>
            <option value="rent">Cho thuê</option>
          </select>
        </div>

        <input
          className="form-control"
          name="streetAddress"
          value={form.streetAddress || ""}
          onChange={handleChange}
          placeholder="Địa chỉ"
        />

        <div className="form-row-2">
          <input
            className="form-control"
            name="ward"
            value={form.ward || ""}
            onChange={handleChange}
            placeholder="Phường"
          />
          <input
            className="form-control"
            name="district"
            value={form.district || ""}
            onChange={handleChange}
            placeholder="Quận"
          />
        </div>

        <div className="form-row-2">
          <input
            className="form-control"
            name="area"
            type="number"
            value={form.area || ""}
            onChange={handleChange}
            placeholder="Diện tích (m²)"
          />
          <input
            className="form-control"
            name="bedrooms"
            type="number"
            value={form.bedrooms || ""}
            onChange={handleChange}
            placeholder="Số phòng ngủ"
          />
        </div>

        <input
          className="form-control"
          name="image"
          value={form.image || ""}
          onChange={handleChange}
          placeholder="Link ảnh"
        />

        <textarea
          className="form-control form-textarea"
          name="description"
          value={form.description || ""}
          onChange={handleChange}
          placeholder="Mô tả"
        />

        <button className="btn btn-blue" type="submit">
          Cập nhật
        </button>
      </form>
    </div>
  );
}

export default EditProperty;