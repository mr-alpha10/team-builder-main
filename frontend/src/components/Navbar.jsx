import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import api from '../api/axiosClient'
import { useAuth } from '../App'

export default function Navbar({ theme, toggleTheme }) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const { setUser } = useAuth()

  const logout = async () => {
    try {
      // Tell the server to invalidate the refresh token
      await api.post('/auth/logout')
    } catch {
      // Still log out client-side even if server call fails
    }
    localStorage.removeItem('token')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('user')
    setUser(null)
    navigate('/login')
  }


  return (
    <nav className="navbar">
      <Link to="/dashboard" className="nav-brand">
        <span style={{ fontSize: '24px', marginRight: '8px' }}>⚡</span>
        TeamBuilder
      </Link>
      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/dashboard" onClick={() => setMenuOpen(false)}>Dashboard</Link>
        <Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link>
        <Link to="/ai" onClick={() => setMenuOpen(false)}>🤖 AI Agent</Link>
        <Link to="/profile" onClick={() => setMenuOpen(false)}>Profile</Link>
        <Link to="/messages" onClick={() => setMenuOpen(false)} title="Messages">✉️</Link>
        <button onClick={toggleTheme} className="btn-icon" title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
          {theme === 'dark' ? '☀️' : '🌙'}
        </button>
        <button onClick={logout} className="btn btn-sm btn-outline">Logout</button>
      </div>
      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
    </nav>
  )
}
