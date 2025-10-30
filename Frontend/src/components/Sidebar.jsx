import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AiOutlineHome, AiOutlineCalendar, AiOutlineSetting } from 'react-icons/ai'
import { BsClipboardCheck, BsTrophy } from 'react-icons/bs'
import { FiUser, FiLogOut } from 'react-icons/fi'

export default function Sidebar() {
  const location = useLocation()

  const menuItems = [
    { path: '/', icon: <AiOutlineHome />, label: 'Home' },
    { path: '/explore', icon: <BsClipboardCheck />, label: 'Explore Sheets' },
    { path: '/profile', icon: <FiUser />, label: 'Profile' },
    { path: '/question-tracker', icon: <BsClipboardCheck />, label: 'Question Tracker' },
    { path: '/event-tracker', icon: <AiOutlineCalendar />, label: 'Event Tracker' },
    { path: '/leaderboard', icon: <BsTrophy />, label: 'Leaderboard' },
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1 className="sidebar-logo">Codolio</h1>
        <p className="sidebar-tagline">Track, analyze & share</p>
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
      </nav>

      <div className="sidebar-footer">
        <button className="sidebar-btn">
          <AiOutlineSetting /> Settings
        </button>
        <button className="sidebar-btn logout">
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  )
}
