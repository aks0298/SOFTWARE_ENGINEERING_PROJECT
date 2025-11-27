import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Sidebar from './components/Sidebar'
import Home from './components/Home'
import ExploreSheets from './components/ExploreSheets'
import StudyAnalysis from './components/StudyAnalysis'
import Profile from './components/Profile'
import QuestionTracker from './components/QuestionTracker'
import AdminPanel from './components/AdminPanel'

export default function App() {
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
                <div className="container">
                  <Profile />
                </div>
              } />
              <Route path="/question-tracker" element={<QuestionTracker />} />
              <Route path="/study-analysis" element={<StudyAnalysis />} />
              <Route path="/admin" element={<AdminPanel />} />
              <Route path="/event-tracker" element={<div className="app-center">Event Tracker - Coming Soon</div>} />
              <Route path="/leaderboard" element={<div className="app-center">Leaderboard - Coming Soon</div>} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  )
}
