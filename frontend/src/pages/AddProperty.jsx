import { useState } from "react";
import { createProperty } from "../services/propertyService";
import { useNavigate } from "react-router-dom";

function AddProperty() {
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProperty({
        ...form,
        price: Number(form.price),
        area: Number(form.area),
        bedrooms: Number(form.bedrooms)
      });

      alert("Add property success");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Add property failed");
    }
  };

  return (
    <div className="form-shell">
      <h2 className="form-title">Đăng bất động sản</h2>

      <form className="form-grid" onSubmit={handleSubmit}>
        <input
          className="form-control"
          name="title"
          placeholder="Tiêu đề"
          value={form.title}
          onChange={handleChange}
        />

        <div className="form-row-2">
          <input
            className="form-control"
            name="price"
            type="number"
            placeholder="Giá"
            value={form.price}
            onChange={handleChange}
          />

          <select
            className="form-control"
            name="listingType"
            value={form.listingType}
            onChange={handleChange}
          >
            <option value="sale">Bán</option>
            <option value="rent">Cho thuê</option>
          </select>
        </div>

        <input
          className="form-control"
          name="streetAddress"
          placeholder="Địa chỉ"
          value={form.streetAddress}
          onChange={handleChange}
        />

        <div className="form-row-2">
          <input
            className="form-control"
            name="ward"
            placeholder="Phường"
            value={form.ward}
            onChange={handleChange}
          />
          <input
            className="form-control"
            name="district"
            placeholder="Quận"
            value={form.district}
            onChange={handleChange}
          />
        </div>

        <div className="form-row-2">
          <input
            className="form-control"
            name="area"
            type="number"
            placeholder="Diện tích (m²)"
            value={form.area}
            onChange={handleChange}
          />
          <input
            className="form-control"
            name="bedrooms"
            type="number"
            placeholder="Số phòng ngủ"
            value={form.bedrooms}
            onChange={handleChange}
          />
        </div>

        <input
          className="form-control"
          name="image"
          placeholder="Link ảnh"
          value={form.image}
          onChange={handleChange}
        />

        <textarea
          className="form-control form-textarea"
          name="description"
          placeholder="Mô tả"
          value={form.description}
          onChange={handleChange}
        />

        <button className="btn btn-green" type="submit">
          Đăng tin
        </button>
      </form>
    </div>
  );
}

export default AddProperty;