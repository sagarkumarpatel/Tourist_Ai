import { NavLink, useNavigate } from "react-router-dom";
import { getAuthToken, getAuthUser, setAuthToken, setAuthUser } from "../services/api.js";

export default function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(getAuthToken());
  const user = getAuthUser();

  const handleLogout = () => {
    setAuthToken("");
    setAuthUser(null);
    navigate("/");
  };

  return (
    <nav className="nav">
      <div className="nav-title">Tourism AI</div>
      <div className="nav-links">
        <NavLink className="nav-link" to="/">
          Home
        </NavLink>
        <NavLink className="nav-link" to="/places">
          Places
        </NavLink>
        <NavLink className="nav-link" to="/places/new">
          Add place
        </NavLink>
        <NavLink className="nav-link" to="/recommend">
          Recommend
        </NavLink>
        {isLoggedIn ? (
          <>
            <NavLink className="nav-link" to="/profile">
              Profile
            </NavLink>
            <span className="nav-badge">
              You&apos;re logged in{user?.name ? `, ${user.name}` : ""}
            </span>
            <button className="nav-link nav-button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink className="nav-link" to="/login">
              Login
            </NavLink>
            <NavLink className="nav-link" to="/signup">
              Sign up
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}
