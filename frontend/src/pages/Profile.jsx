import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMe } from "../services/userService";
import { getMyProperties } from "../services/propertyService";
import PropertyCard from "../components/PropertyCard";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const [userRes, propertiesRes] = await Promise.all([
        getMe(),
        getMyProperties()
      ]);

      setUser(userRes.data);
      setProperties(propertiesRes.data || []);
    } catch (err) {
      console.error(err);
      alert("Please login first");
      navigate("/login");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleFavorite = () => {
    loadProfile();
  };

  if (loading) {
    return (
      <div className="page-container">
        <h2 className="section-title">Đang tải...</h2>
      </div>
    );
  }

  return (
    <div className="page-container">
      <h2 className="section-title">👤 Trang cá nhân</h2>
      <p className="section-subtitle">
        Quản lý thông tin tài khoản và các bất động sản bạn đã đăng.
      </p>

      <div className="profile-card card">
        <div className="profile-avatar">
          {user?.name ? user.name.charAt(0).toUpperCase() : "U"}
        </div>

        <div className="profile-info">
          <h3>{user?.name || "User"}</h3>
          <p>{user?.email}</p>
          <span className={`profile-role ${user?.role}`}>
            {user?.role === "admin" ? "Admin" : "User"}
          </span>
        </div>

        <div className="profile-stats">
          <div className="profile-stat-box">
            <strong>{properties.length}</strong>
            <span>Tin đã đăng</span>
          </div>
        </div>
      </div>

      <div className="profile-header-row">
        <h3 className="section-title" style={{ fontSize: "28px", marginBottom: 0 }}>
          🏠 Bất động sản của tôi
        </h3>

        <button className="btn btn-green" onClick={() => navigate("/add")}>
          + Đăng tin mới
        </button>
      </div>

      {properties.length === 0 ? (
        <div className="empty-state">
          Bạn chưa đăng bất động sản nào.
        </div>
      ) : (
        <div className="property-grid">
          {properties.map((item) => (
            <PropertyCard
              key={item._id}
              property={item}
              isFavorite={false}
              onToggle={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Profile;