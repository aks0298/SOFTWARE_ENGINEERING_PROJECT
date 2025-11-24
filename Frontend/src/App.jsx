import React, { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Home from './components/Home'
import ExploreSheets from './components/ExploreSheets'
import Profile from './components/Profile'
import QuestionTracker from './components/QuestionTracker'

export default function App() {
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // Fetch the local profile JSON placed in public/profile.json
    fetch('/profile.json')
      .then(res => {
        if (!res.ok) throw new Error('Failed to load profile.json')
        return res.json()
      })
      .then(json => {
        setProfile(json.data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  return (
    <AuthProvider>
      <Router>
        <div className="app-layout">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<ExploreSheets />} />
              <Route path="/profile" element={
                loading ? (
                  <div className="app-center">Loading profile...</div>
                ) : error ? (
                  <div className="app-center">Error: {error}</div>
                ) : (
                  <div className="container">
                    <Profile data={profile} />
                  </div>
                )
              } />
              <Route path="/question-tracker" element={<QuestionTracker />} />
              <Route path="/event-tracker" element={<div className="app-center">Event Tracker - Coming Soon</div>} />
              <Route path="/leaderboard" element={<div className="app-center">Leaderboard - Coming Soon</div>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}
