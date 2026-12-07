import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import type { User } from '../types/User'
import './Navbar.css'

interface NavbarProps {
  currentUser: User | null
  setCurrentUser: React.Dispatch<
    React.SetStateAction<User | null>
  >
}

export default function Navbar({
  currentUser,
  setCurrentUser
}: NavbarProps) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setCurrentUser(null)
    navigate('/')
  }
  
  return (
    <nav className="navbar">
      <div className="navbar-left">
        <NavLink to="/" className="logo">
          Marketplace
        </NavLink>

        {currentUser && (
          <span className="navbar-user">
            {currentUser.username}
          </span>
        )}
      </div>
      <div className="navbar-links">
        <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? 'active' : ''
            }
          >
            Home
          </NavLink>
        {currentUser ? (
          <>
          <NavLink to="/my-listings"> My Listings </NavLink>
            <button
              onClick={handleLogout}
              className="logout-button"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
      {currentUser && (
        <NavLink to="/create" className="create-button">
          Create Listing
        </NavLink>
      )}
      </div>
    </nav>
  )
}