import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Login from './Login'
import { FiBarChart2, FiEdit3, FiCode, FiCalendar, FiCheckCircle, FiArrowRight, FiAward } from 'react-icons/fi'
import { SiLeetcode, SiCodeforces, SiCodechef, SiGeeksforgeeks, SiHackerrank, SiGithub } from 'react-icons/si'
import { BiLineChart } from 'react-icons/bi'
import { HiOutlineDocumentText } from 'react-icons/hi'
import { IoSettingsOutline } from 'react-icons/io5'
import { RiLinkedinLine, RiTwitterXLine, RiInstagramLine } from 'react-icons/ri'
import { BsFire } from 'react-icons/bs'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const [showLogin, setShowLogin] = useState(false)

  const features = [
    {
      title: 'Your All-in-One Coding Portfolio',
      description: 'Track your coding progress across multiple platforms',
      icon: <FiBarChart2 />,
      image: <BiLineChart />,
      link: '/profile',
      points: [
        'See cumulative questions solved',
        'Track your streak across multiple platforms',
        'Identify your strengths and areas of improvement',
        'Get classification of Problems solved',
        'Monitor your ratings in contests over time',
        'Showcase your Achievements'
      ]
    },
    {
      title: 'Simplify Your Prep',
      description: 'Say goodbye to last-minute stress. Track all your questions and notes in one place',
      icon: <FiEdit3 />,
      image: <HiOutlineDocumentText />,
      link: '/question-tracker',
      points: [
        'Tag & filter questions for easy organization',
        'Track all coding sheets in one place',
        'Add detailed notes to questions easily',
        'Review and revise with ease'
      ]
    },
    {
      title: 'Hub for your Projects and Dev Stats',
      description: 'Unlock the Story Behind Your GitHub Contributions',
      icon: <FiCode />,
      image: <IoSettingsOutline />,
      link: '/profile',
      points: [
        'Insights, Stats, and More, All in One Place',
        'Showcase Your Projects and Share with Peers',
        'Inspire Collaboration and Growth'
      ]
    },
    {
      title: 'Never Miss a Contest',
      description: 'Track coding contests and set reminders with just one click',
      icon: <FiCalendar />,
      image: <FiAward />,
      link: '/event-tracker',
      points: [
        'Get notifications for upcoming contests',
        'Track contests from multiple platforms',
        'Set custom reminders'
      ]
    }
  ]

  const platforms = [
    { name: 'LeetCode', icon: <SiLeetcode />, color: '#FFA116' },
    { name: 'CodeForces', icon: <SiCodeforces />, color: '#1F8ACB' },
    { name: 'CodeChef', icon: <SiCodechef />, color: '#5B4638' },
    { name: 'GeeksforGeeks', icon: <SiGeeksforgeeks />, color: '#2F8D46' },
    { name: 'HackerRank', icon: <SiHackerrank />, color: '#00EA64' },
    { name: 'GitHub', icon: <SiGithub />, color: '#181717' }
  ]

  return (
    <div className="home-container">
      {showLogin && <Login onClose={() => setShowLogin(false)} />}
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Track, analyze & share
            <span className="hero-highlight"> your Coding Journey</span>
          </h1>
          <p className="hero-description">
            CodeTrace helps you navigate and track your coding journey to success
          </p>
          <div className="hero-buttons">
            {isAuthenticated ? (
              <Link to="/profile" className="btn btn-primary">
                Go to Dashboard
              </Link>
            ) : (
              <button onClick={() => setShowLogin(true)} className="btn btn-primary">
                Get Started
              </button>
            )}
            <Link to="/explore" className="btn btn-secondary">
              Explore Sheets
            </Link>
          </div>
        </div>
        <div className="hero-illustration">
          <div className="floating-card">
            <div className="card-header"><FiBarChart2 /> Your Progress</div>
            <div className="card-stats">
              <div className="stat">
                <div className="stat-number">500+</div>
                <div className="stat-label">Questions Solved</div>
              </div>
              <div className="stat">
                <div className="stat-number"><BsFire /> 120</div>
                <div className="stat-label">Days Streak</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="platforms-section">
        <h2 className="section-title">Your Favourite Coding Platforms</h2>
        <p className="section-subtitle">Streamlined in CodeTrace to simplify your coding journey</p>
        <div className="platforms-grid">
          {platforms.map((platform, index) => (
            <div key={index} className="platform-card" style={{ borderLeft: `4px solid ${platform.color}` }}>
              <span className="platform-icon">{platform.icon}</span>
              <span className="platform-name">{platform.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        {features.map((feature, index) => (
          <div key={index} className={`feature-block ${index % 2 === 0 ? 'even' : 'odd'}`}>
            <div className="feature-content">
              <div className="feature-badge">{feature.icon}</div>
              <h2 className="feature-title">{feature.title}</h2>
              <p className="feature-description">{feature.description}</p>
              <ul className="feature-points">
                {feature.points.map((point, i) => (
                  <li key={i}>
                    <FiCheckCircle className="checkmark" /> {point}
                  </li>
                ))}
              </ul>
              <Link to={feature.link} className="feature-link">
                Try Now <FiArrowRight />
              </Link>
            </div>
            <div className="feature-visual">
              <div className="visual-placeholder">{feature.image}</div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2 className="cta-title">Ready to unlock your Coding Portfolio?</h2>
          <p className="cta-subtitle">Unlock your CodeTrace profile now</p>
          {isAuthenticated ? (
            <Link to="/profile" className="btn btn-cta">
              View Profile
            </Link>
          ) : (
            <button onClick={() => setShowLogin(true)} className="btn btn-cta">
              Login / Signup
            </button>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="footer-links">
          <a href="#faq">FAQ</a>
          <a href="#support">Support</a>
          <a href="#contact">Contact Us</a>
          <a href="#privacy">Privacy</a>
          <a href="#terms">Terms</a>
        </div>
        <div className="footer-socials">
          <a href="#linkedin" className="social-icon"><RiLinkedinLine /></a>
          <a href="#twitter" className="social-icon"><RiTwitterXLine /></a>
          <a href="#instagram" className="social-icon"><RiInstagramLine /></a>
        </div>
        <p className="footer-copyright">© 2025 CodeTrace, Inc. All rights reserved.</p>
      </footer>
    </div>
  )
}
