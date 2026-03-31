import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import { toggleFavorite } from "../services/favoriteService";

function PropertyCard({ property, isFavorite, onToggle }) {
  const navigate = useNavigate();
  const isRent = property.listingType === "rent";

  const handleFavorite = async (e) => {
    e.stopPropagation();

    try {
      await toggleFavorite(property._id);
      onToggle(property._id);

      if (isFavorite) {
        alert("Đã bỏ khỏi yêu thích");
      } else {
        alert("Đã thêm vào yêu thích");
      }
    } catch (err) {
      alert("Vui lòng đăng nhập");
    }
  };

  return (
    <div
      className="card property-card"
      onClick={() => navigate(`/property/${property._id}`)}
    >
      <div className="property-image-wrap">
        <img
          src={property.image || "https://via.placeholder.com/300"}
          alt={property.title}
          className="property-image"
        />

        <button
          className="favorite-btn"
          onClick={handleFavorite}
          type="button"
        >
          <FaHeart color={isFavorite ? "red" : "#cbd5e1"} size={22} />
        </button>
      </div>

      <div className="property-body">
        <span className={`badge ${isRent ? "rent" : "sale"}`}>
          {isRent ? "Cho thuê" : "Bán"}
        </span>

        <h3 className="property-title">{property.title}</h3>

        <div className="property-location">
          {property.ward}, {property.district}
        </div>

        <div className="property-meta">
          {property.area} m² • {property.bedrooms} phòng ngủ
        </div>

        <div className="property-price">
          {property.price?.toLocaleString()} đ {isRent ? "/tháng" : ""}
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;