import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getUnreadMessageCount } from '../services/messageService'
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
  const [unreadCount, setUnreadCount] = useState(0)

  const navigate = useNavigate()

  useEffect(() => {
    const loadUnreadCount = async () => {
      const data =
        await getUnreadMessageCount()

      setUnreadCount(Number(data))
    }

    if (currentUser) {
      loadUnreadCount()
    }

    const handleMessagesRead = () => {
      loadUnreadCount()
    }

    window.addEventListener(
      'messages-read',
      handleMessagesRead
    )

    return () => {
      window.removeEventListener(
        'messages-read',
        handleMessagesRead
      )
    }
  }, [currentUser])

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
            }>
            Home
          </NavLink>
        {currentUser ? (
          <>
          <NavLink to="/my-listings"> My Listings </NavLink>
          <NavLink to="/messages">Messages
              {unreadCount > 0 && (
                <span className="message-badge">
                  {unreadCount}
                </span>
              )}
            </NavLink>
            <button
              onClick={handleLogout}
              className="logout-button">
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