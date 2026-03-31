import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getProperty, deleteProperty } from "../services/propertyService";
import { startConversation } from "../services/messageService";

function PropertyDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  // Giải mã token để lấy thông tin người dùng
  let decoded = null;
  try {
    if (token) {
      decoded = jwtDecode(token);
    }
  } catch (err) {
    decoded = null;
  }

  useEffect(() => {
    fetchProperty();
  }, [id]);

  const fetchProperty = async () => {
    try {
      const res = await getProperty(id);
      setProperty(res.data);
    } catch (err) {
      console.error(err);
      alert("Lỗi khi tải thông tin bất động sản");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa bài đăng này?");
    if (!confirmDelete) return;

    try {
      await deleteProperty(id);
      alert("Đã xóa thành công!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Xóa thất bại");
    }
  };

  const handleStartChat = async () => {
    if (!token) {
      alert("Vui lòng đăng nhập để gửi tin nhắn");
      navigate("/login");
      return;
    }

    try {
      const res = await startConversation(id);
      navigate(`/messages/${res.data._id}`);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Không thể bắt đầu cuộc hội thoại");
    }
  };

  if (loading) {
    return <h2 style={{ padding: "20px", textAlign: "center" }}>Đang tải...</h2>;
  }

  if (!property) {
    return <h2 style={{ padding: "20px", textAlign: "center" }}>Không tìm thấy bất động sản</h2>;
  }

  // Phân quyền
  const isAdmin = decoded?.role === "admin";
  const isOwner = decoded?.id === property?.createdBy?._id;
  const canManage = isAdmin || isOwner;
  const isRent = property.listingType === "rent";

  return (
    <div style={{ maxWidth: "900px", margin: "auto", padding: "20px" }}>
      {/* Thanh điều hướng và hành động */}
      <div style={{ marginBottom: "20px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        <button onClick={() => navigate("/")} style={btnStyle}>
          ⬅ Quay lại
        </button>

        {canManage && (
          <>
            <button
              onClick={() => navigate(`/edit/${id}`)}
              style={{ ...btnStyle, background: "#2563eb" }}
            >
              ✏️ Chỉnh sửa
            </button>
            <button
              onClick={handleDelete}
              style={{ ...btnStyle, background: "#dc2626" }}
            >
              ❌ Xóa
            </button>
          </>
        )}

        {!isOwner && (
          <button
            onClick={handleStartChat}
            style={{ ...btnStyle, background: "#16a34a" }}
          >
            💬 Liên hệ chủ tin
          </button>
        )}
      </div>

      {/* Hình ảnh */}
      <img
        src={property.image || "https://via.placeholder.com/800x400"}
        alt={property.title}
        style={{
          width: "100%",
          height: "450px",
          objectFit: "cover",
          borderRadius: "12px",
          boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)"
        }}
      />

      {/* Tiêu đề và Địa chỉ */}
      <h1 style={{ marginTop: "24px", fontSize: "2rem", color: "#111827" }}>{property.title}</h1>
      <p style={{ color: "#6b7280", fontSize: "1.1rem", marginBottom: "16px" }}>
        📍 {property.location}
      </p>

      {/* Thông số kỹ thuật */}
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginBottom: "20px" }}>
        <span
          style={{
            padding: "6px 16px",
            borderRadius: "999px",
            background: isRent ? "#2563eb" : "#16a34a",
            color: "#fff",
            fontWeight: "600",
            fontSize: "14px"
          }}
        >
          {isRent ? "Cho thuê" : "Bán"}
        </span>
        <span style={infoBadgeStyle}>📐 {property.area} m²</span>
        <span style={infoBadgeStyle}>🛏️ {property.bedrooms} phòng ngủ</span>
        <span style={infoBadgeStyle}>🏘️ {property.ward}</span>
        <span style={infoBadgeStyle}>🏙️ {property.district}</span>
      </div>

      {/* Giá cả */}
      <p style={{ color: "#16a34a", fontSize: "32px", fontWeight: "bold", marginBottom: "20px" }}>
        {property.price?.toLocaleString()} VND {isRent ? <span style={{fontSize: '18px', color: '#6b7280'}}>/ tháng</span> : ""}
      </p>

      {/* Chi tiết địa chỉ và Người đăng */}
      <div style={{ background: "#f8fafc", padding: "20px", borderRadius: "12px", marginBottom: "24px", border: "1px solid #e2e8f0" }}>
        <h3 style={{ marginTop: 0, marginBottom: "15px" }}>Thông tin chi tiết</h3>
        <p style={detailTextStyle}><strong>Địa chỉ:</strong> {property.streetAddress}</p>
        <p style={detailTextStyle}><strong>Phường/Xã:</strong> {property.ward}</p>
        <p style={detailTextStyle}><strong>Quận/Huyện:</strong> {property.district}</p>
        <p style={detailTextStyle}><strong>Thành phố:</strong> {property.city}</p>
        <hr style={{ border: "0", borderTop: "1px solid #e2e8f0", margin: "15px 0" }} />
        <p style={{ ...detailTextStyle, margin: 0 }}>
          <strong>Người đăng:</strong> {property.createdBy?.name || "N/A"} 
          {property.createdBy?.email && ` (${property.createdBy.email})`}
        </p>
      </div>

      {/* Mô tả */}
      <div style={{ background: "#fff", padding: "20px", borderRadius: "12px", border: "1px solid #e5e7eb" }}>
        <h3 style={{ marginTop: 0 }}>Mô tả</h3>
        <p style={{ lineHeight: "1.8", color: "#374151", whiteSpace: "pre-line" }}>
          {property.description || "Không có mô tả chi tiết cho bất động sản này."}
        </p>
      </div>
    </div>
  );
}

// Styles
const btnStyle = {
  padding: "10px 16px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  background: "#4b5563",
  color: "#fff",
  fontWeight: "500",
  transition: "opacity 0.2s",
  display: "flex",
  alignItems: "center",
  gap: "5px"
};

const infoBadgeStyle = {
  padding: "6px 14px",
  borderRadius: "999px",
  background: "#f1f5f9",
  color: "#334155",
  fontSize: "14px",
  fontWeight: "500",
  border: "1px solid #e2e8f0"
};

const detailTextStyle = {
  margin: "0 0 10px 0",
  color: "#1e293b",
  fontSize: "15px"
};

export default PropertyDetail;