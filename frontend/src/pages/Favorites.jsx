import { useEffect, useState } from "react";
import { getFavorites } from "../services/favoriteService";
import PropertyCard from "../components/PropertyCard";

function Favorites() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    try {
      const res = await getFavorites();
      const data = res.data.filter((f) => f.property !== null);
      setList(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRemove = (propertyId) => {
    setList((prev) => prev.filter((item) => item.property._id !== propertyId));
  };

  return (
    <div className="page-container">
      <h2 className="section-title">❤️ Bất động sản yêu thích</h2>
      <p className="section-subtitle">
        Lưu lại những tin bạn quan tâm để xem lại nhanh hơn.
      </p>

      {list.length === 0 ? (
        <div className="empty-state">
          Bạn chưa có bất động sản yêu thích nào.
        </div>
      ) : (
        <div className="property-grid">
          {list.map((item) => (
            <PropertyCard
              key={item._id}
              property={item.property}
              isFavorite={true}
              onToggle={handleRemove}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;