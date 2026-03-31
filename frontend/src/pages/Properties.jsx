import { useEffect, useMemo, useState } from "react";
import { getProperties } from "../services/propertyService";
import { getFavorites } from "../services/favoriteService";
import PropertyCard from "../components/PropertyCard";

function Properties() {
  const [properties, setProperties] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [keyword, setKeyword] = useState("");
  const [activeType, setActiveType] = useState("all");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedWard, setSelectedWard] = useState("");
  const [selectedPriceRange, setSelectedPriceRange] = useState("");
  const [selectedAreaRange, setSelectedAreaRange] = useState("");

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    let result = [...properties];

    if (activeType !== "all") {
      result = result.filter((p) => p.listingType === activeType);
    }

    if (selectedDistrict) {
      result = result.filter((p) => p.district === selectedDistrict);
    }

    if (selectedWard) {
      result = result.filter((p) => p.ward === selectedWard);
    }

    if (keyword.trim()) {
      const text = keyword.toLowerCase();

      result = result.filter((p) =>
        [p.title, p.location, p.ward, p.district, p.streetAddress]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(text))
      );
    }

    if (selectedPriceRange) {
      result = result.filter((p) => {
        const price = Number(p.price);

        if (activeType === "rent") {
          switch (selectedPriceRange) {
            case "under-10m":
              return price < 10000000;
            case "10m-20m":
              return price >= 10000000 && price <= 20000000;
            case "20m-30m":
              return price > 20000000 && price <= 30000000;
            case "over-30m":
              return price > 30000000;
            default:
              return true;
          }
        }

        switch (selectedPriceRange) {
          case "under-3b":
            return price < 3000000000;
          case "3b-5b":
            return price >= 3000000000 && price <= 5000000000;
          case "5b-10b":
            return price > 5000000000 && price <= 10000000000;
          case "over-10b":
            return price > 10000000000;
          default:
            return true;
        }
      });
    }

    if (selectedAreaRange) {
      result = result.filter((p) => {
        const area = Number(p.area);

        switch (selectedAreaRange) {
          case "under-50":
            return area < 50;
          case "50-100":
            return area >= 50 && area <= 100;
          case "100-200":
            return area > 100 && area <= 200;
          case "over-200":
            return area > 200;
          default:
            return true;
        }
      });
    }

    setFiltered(result);
  }, [
    properties,
    activeType,
    selectedDistrict,
    selectedWard,
    keyword,
    selectedPriceRange,
    selectedAreaRange
  ]);

  const fetchData = async () => {
    try {
      const resProps = await getProperties();
      setProperties(resProps.data);
      setFiltered(resProps.data);

      const token = localStorage.getItem("token");

      if (token) {
        const resFavs = await getFavorites();

        const favIds = resFavs.data
          .filter((f) => f.property !== null)
          .map((f) => f.property._id);

        setFavorites(favIds);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const districtOptions = useMemo(() => {
    return [...new Set(properties.map((p) => p.district).filter(Boolean))].sort();
  }, [properties]);

  const wardOptions = useMemo(() => {
    const source = selectedDistrict
      ? properties.filter((p) => p.district === selectedDistrict)
      : properties;

    return [...new Set(source.map((p) => p.ward).filter(Boolean))].sort();
  }, [properties, selectedDistrict]);

  const handleToggleFavorite = (propertyId) => {
    setFavorites((prev) => {
      if (prev.includes(propertyId)) {
        return prev.filter((id) => id !== propertyId);
      }

      return [...prev, propertyId];
    });
  };

  const handleDistrictChange = (e) => {
    setSelectedDistrict(e.target.value);
    setSelectedWard("");
  };

  const handleTypeChange = (type) => {
    setActiveType(type);
    setSelectedPriceRange("");
  };

  const handleReset = () => {
    setKeyword("");
    setSelectedDistrict("");
    setSelectedWard("");
    setActiveType("all");
    setSelectedPriceRange("");
    setSelectedAreaRange("");
  };

  const renderPriceOptions = () => {
    if (activeType === "rent") {
      return (
        <>
          <option value="">Tất cả mức giá thuê</option>
          <option value="under-10m">Dưới 10 triệu/tháng</option>
          <option value="10m-20m">10 - 20 triệu/tháng</option>
          <option value="20m-30m">20 - 30 triệu/tháng</option>
          <option value="over-30m">Trên 30 triệu/tháng</option>
        </>
      );
    }

    return (
      <>
        <option value="">Tất cả mức giá bán</option>
        <option value="under-3b">Dưới 3 tỷ</option>
        <option value="3b-5b">3 - 5 tỷ</option>
        <option value="5b-10b">5 - 10 tỷ</option>
        <option value="over-10b">Trên 10 tỷ</option>
      </>
    );
  };

  return (
    <div className="page-container">
      <h2 className="section-title">🏠 Danh sách bất động sản</h2>
      <p className="section-subtitle">
        Tìm nhà bán và nhà cho thuê tại TP.HCM với giao diện gọn, rõ và dễ lọc.
      </p>

      <div className="toolbar">
        <div className="filter-group">
          <button className="btn btn-light" onClick={() => handleTypeChange("all")}>
            Tất cả
          </button>

          <button className="btn btn-light" onClick={() => handleTypeChange("sale")}>
            Nhà bán
          </button>

          <button className="btn btn-light" onClick={() => handleTypeChange("rent")}>
            Nhà thuê
          </button>
        </div>
      </div>

      <div className="toolbar">
        <input
          className="control search-input"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="Tìm theo tiêu đề, phường, quận..."
        />

        <select
          className="control"
          value={selectedDistrict}
          onChange={handleDistrictChange}
        >
          <option value="">Tất cả quận</option>
          {districtOptions.map((district) => (
            <option key={district} value={district}>
              {district}
            </option>
          ))}
        </select>

        <select
          className="control"
          value={selectedWard}
          onChange={(e) => setSelectedWard(e.target.value)}
        >
          <option value="">Tất cả phường</option>
          {wardOptions.map((ward) => (
            <option key={ward} value={ward}>
              {ward}
            </option>
          ))}
        </select>

        <select
          className="control"
          value={selectedPriceRange}
          onChange={(e) => setSelectedPriceRange(e.target.value)}
          disabled={activeType === "all"}
        >
          {activeType === "all" ? (
            <option value="">Chọn Nhà bán hoặc Nhà thuê để lọc giá</option>
          ) : (
            renderPriceOptions()
          )}
        </select>

        <select
          className="control"
          value={selectedAreaRange}
          onChange={(e) => setSelectedAreaRange(e.target.value)}
        >
          <option value="">Tất cả diện tích</option>
          <option value="under-50">Dưới 50m²</option>
          <option value="50-100">50m² - 100m²</option>
          <option value="100-200">100m² - 200m²</option>
          <option value="over-200">Trên 200m²</option>
        </select>

      </div>

      <p className="section-subtitle">
        Tìm thấy: <strong>{filtered.length}</strong> bất động sản
      </p>

      {filtered.length === 0 ? (
        <div className="empty-state">Không tìm thấy bất động sản phù hợp.</div>
      ) : (
        <div className="property-grid">
          {filtered.map((p) => (
            <PropertyCard
              key={p._id}
              property={p}
              isFavorite={favorites.includes(p._id)}
              onToggle={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Properties;