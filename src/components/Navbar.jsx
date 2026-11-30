import { Link, useNavigate } from "react-router"
import { useAuth } from "../context/AuthContext"

function Navbar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/")
  }

  return (
    <header >
      <nav >
        <Link to="/" >
          <span >✓</span>
          Tasklane
        </Link>

        {user ? (
          <div >
            <Link to="/dashboard">Me view</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/notes">Notes</Link>
            <Link to="/reports">Reports</Link>
            <Link to="/profile">Profile</Link>
            <button  onClick={handleLogout}>
              Sign Out
            </button>
          </div>
        ) : (
          <div >
            <Link to="/sign-in">Sign In</Link>
            <Link to="/sign-up" >
              Start for free
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
