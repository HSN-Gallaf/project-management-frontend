import { Link, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="nav-header">
      <nav className="container nav-nav">
        <Link className="logo" to="/">Tasklane</Link>

        {user ? (
          <div className="nav-links">
            <Link to="/dashboard">My view</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/notes">Notes</Link>
            <Link to="/calander">Calander</Link>
            <Link to="/profile">Profile</Link>
            <button className="btn btn-small" onClick={handleLogout}>Sign Out</button>
          </div>
        ) : (
          <div className="nav-links">
            <Link to="/sign-in">Sign In</Link>
            <Link className="btn btn-primary" to="/sign-up">Start for free</Link>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
