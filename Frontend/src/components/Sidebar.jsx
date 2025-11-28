import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { AiOutlineHome, AiOutlineCalendar, AiOutlineSetting, AiOutlineCode } from 'react-icons/ai'
import { BsClipboardCheck, BsTrophy } from 'react-icons/bs'
import { FiUser, FiLogOut, FiShield } from 'react-icons/fi'
import ChangePassword from './ChangePassword'

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { isAuthenticated, logout, user } = useAuth()
  const [showChangePassword, setShowChangePassword] = useState(false)
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false)

  const menuItems = [
    { path: '/', icon: <AiOutlineHome />, label: 'Home' },
    { path: '/explore', icon: <BsClipboardCheck />, label: 'Explore Sheets' },
    { path: '/profile', icon: <FiUser />, label: 'Profile' },
    { path: '/question-tracker', icon: <BsClipboardCheck />, label: 'Question Tracker' },
    { path: '/study-analysis', icon: <AiOutlineCode />, label: 'Study Analysis' },
    { path: '/event-tracker', icon: <AiOutlineCalendar />, label: 'Event Tracker' },
    { path: '/leaderboard', icon: <BsTrophy />, label: 'Leaderboard' },
  ]

  const adminMenuItems = [
    { path: '/admin', icon: <FiShield />, label: 'Admin Panel' },
  ]

  const handleLogout = () => {
    setShowLogoutConfirm(true)
  }

  const confirmLogout = () => {
    logout()
    setShowLogoutConfirm(false)
    navigate('/')
  }

  const cancelLogout = () => {
    setShowLogoutConfirm(false)
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">CodeTrace</h1>
        <p className="sidebar-tagline">Track, analyze & share</p>
        {isAuthenticated && user && (
          <div className="sidebar-user">
            <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
            <div className="user-info">
              <p className="user-name">{user.name}</p>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        )}
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
        
        {isAuthenticated && user?.role === 'admin' && (
          <div className="sidebar-divider" />
        )}
        
        {isAuthenticated && user?.role === 'admin' && adminMenuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item admin-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        {isAuthenticated && (
          <button 
            className="sidebar-btn" 
            onClick={() => setShowChangePassword(true)}
          >
            <AiOutlineSetting /> Change Password
          </button>
        )}
        {isAuthenticated && (
          <button className="sidebar-btn logout" onClick={handleLogout}>
            <FiLogOut /> Logout
          </button>
        )}
      </div>

      {showChangePassword && (
        <ChangePassword onClose={() => setShowChangePassword(false)} />
      )}

      {showLogoutConfirm && (
        <div className="login-overlay" onClick={cancelLogout}>
          <div className="logout-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="logout-confirm-icon">
              <FiLogOut />
            </div>
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>
            <div className="logout-confirm-buttons">
              <button className="btn-cancel" onClick={cancelLogout}>
                Cancel
              </button>
              <button className="btn-confirm" onClick={confirmLogout}>
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  )
}
