import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    alert("Logged out");
    navigate("/login");
  };

  return (
    <div className="navbar">
      <Link to="/" className="navbar-logo" style={{ textDecoration: "none", color: "inherit" }}>
        🏠 Đất Sài Gòn
      </Link>

      <div className="navbar-menu">
        <Link to="/" className="navbar-link">
          🏠 Home
        </Link>

        <Link to="/news" className="navbar-link">
          📰 News
        </Link>

        {token && (
          <Link to="/favorites" className="navbar-link">
            ❤️ Favorites
          </Link>
        )}

        {token && (
          <Link to="/messages" className="navbar-link">
            💬 Messages
          </Link>
        )}

        {token && (
          <Link to="/profile" className="navbar-link">
            👤 Profile
          </Link>
        )}

        {!token ? (
          <>
            <Link to="/login" className="navbar-link">
              Login
            </Link>

            <Link to="/register" className="navbar-link">
              Register
            </Link>
          </>
        ) : (
          <button onClick={handleLogout} className="navbar-btn logout">
            Logout
          </button>
        )}
      </div>
    </div>
  );
}

export default Navbar;