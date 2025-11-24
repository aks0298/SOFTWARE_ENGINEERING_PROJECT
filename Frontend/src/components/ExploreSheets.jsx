import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaGoogle, FaMicrosoft, FaAmazon, FaApple, FaUber } from 'react-icons/fa'
import { SiNetflix, SiAdobe, SiAirbnb, SiMeta } from 'react-icons/si'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { AiOutlineStar, AiOutlinePlus, AiOutlineCheck } from 'react-icons/ai'
import { BsBookmark, BsSearch, BsFilter } from 'react-icons/bs'
import { IoSearchOutline } from 'react-icons/io5'
import { MdOutlineLock } from 'react-icons/md'

export default function ExploreSheets() {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState('explore')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [followedSheets, setFollowedSheets] = useState([])

  const categories = [
    { id: 'all', name: 'All Sheets', count: 30 },
    { id: 'company', name: 'Company Wise', count: 15 },
    { id: 'topic', name: 'Topic Wise', count: 10 },
    { id: 'difficulty', name: 'Difficulty Based', count: 5 },
  ]

  const mainTabs = [
    { id: 'explore', name: 'Explore Sheets' },
    { id: 'mysheets', name: 'My Sheets' },
  ]

  const exploreTabs = [
    { id: 'popular', name: 'Popular' },
    { id: 'company', name: 'Company Wise' },
    { id: 'trending', name: 'Trending' },
    { id: 'new', name: 'New' },
  ]

  const [exploreSubTab, setExploreSubTab] = useState('popular')

  const sheets = [
    {
      id: 1,
      title: 'Striver A2Z DSA Course/Sheet',
      author: 'Striver',
      questions: 456,
      completed: 0,
      description: 'Complete DSA roadmap with 450+ problems covering all topics',
      topics: ['Array', 'String', 'Tree', 'Graph', 'DP'],
      rating: 4.9,
      users: '50K+',
      isPremium: false,
      category: 'topic',
      url: 'https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2'
    },
    {
      id: 2,
      title: 'NeetCode 150',
      author: 'NeetCode',
      questions: 150,
      completed: 0,
      description: 'Essential coding interview questions for FAANG preparation',
      topics: ['Array', 'DP', 'Graph', 'Tree'],
      rating: 4.8,
      users: '35K+',
      isPremium: false,
      category: 'topic',
      url: 'https://neetcode.io/practice'
    },
    {
      id: 3,
      title: 'Blind 75',
      author: 'Blind',
      questions: 75,
      completed: 0,
      description: 'Top 75 LeetCode questions to crack coding interviews',
      topics: ['Array', 'String', 'DP', 'Tree'],
      rating: 4.9,
      users: '80K+',
      isPremium: false,
      category: 'topic',
      url: 'https://neetcode.io/practice'
    },
    {
      id: 4,
      title: 'Leetcode Top Interview 150',
      author: 'LeetCode',
      questions: 150,
      completed: 0,
      description: 'Top interview questions from LeetCode',
      topics: ['Array', 'String', 'DP', 'Tree', 'Graph'],
      rating: 4.7,
      users: '45K+',
      isPremium: false,
      category: 'topic',
      url: 'https://leetcode.com/studyplan/top-interview-150/'
    },
    {
      id: 5,
      title: 'Google Interview Questions',
      author: 'Codolio',
      questions: 120,
      completed: 0,
      description: 'Frequently asked questions in Google interviews',
      topics: ['Array', 'Tree', 'Graph', 'System Design'],
      rating: 4.7,
      users: '25K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/google/'
    },
    {
      id: 6,
      title: 'Amazon SDE Sheet',
      author: 'Codolio',
      questions: 95,
      completed: 0,
      description: 'Amazon specific coding questions for SDE roles',
      topics: ['Array', 'String', 'Tree', 'DP'],
      rating: 4.6,
      users: '20K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/amazon/'
    },
    {
      id: 7,
      title: 'Microsoft Interview Questions',
      author: 'Codolio',
      questions: 110,
      completed: 0,
      description: 'Complete guide for Microsoft technical interviews',
      topics: ['Array', 'Graph', 'DP', 'System Design'],
      rating: 4.7,
      users: '18K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/microsoft/'
    },
    {
      id: 8,
      title: 'Facebook (Meta) Interview Questions',
      author: 'Codolio',
      questions: 10,
      completed: 0,
      description: 'Questions asked in Meta technical interviews',
      topics: ['Array', 'Graph', 'Tree', 'System Design'],
      rating: 4.8,
      users: '22K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/facebook/'
    },
    {
      id: 9,
      title: 'Apple Interview Questions',
      author: 'Codolio',
      questions: 10,
      completed: 0,
      description: 'Questions asked in Apple technical interviews',
      topics: ['Array', 'Tree', 'DP', 'System Design'],
      rating: 4.7,
      users: '15K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/apple/'
    },
    {
      id: 10,
      title: 'Netflix Interview Questions',
      author: 'Codolio',
      questions: 10,
      completed: 0,
      description: 'Questions asked in Netflix technical interviews',
      topics: ['Array', 'Algorithm', 'System Design'],
      rating: 4.6,
      users: '12K+',
      isPremium: true,
      category: 'company',
      url: 'https://leetcode.com/company/netflix/'
    },
    {
      id: 11,
      title: 'Dynamic Programming Mastery',
      author: 'LeetCode',
      questions: 180,
      completed: 0,
      description: 'Master DP patterns with curated problem set',
      topics: ['Dynamic Programming', 'Recursion', 'Memoization'],
      rating: 4.8,
      users: '30K+',
      isPremium: false,
      category: 'topic',
      url: 'https://leetcode.com/tag/dynamic-programming/'
    },
  ]

  const filteredSheets = sheets.filter(sheet => {
    const categoryMatch = selectedCategory === 'all' || sheet.category === selectedCategory
    const searchMatch = searchQuery === '' || 
      sheet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sheet.description.toLowerCase().includes(searchQuery.toLowerCase())
    return categoryMatch && searchMatch
  })

  const handleStartPracticing = (sheetId) => {
    // Navigate to question tracker with the selected sheet
    navigate(`/question-tracker?sheet=${sheetId}`)
  }

  const handleFollowSheet = (sheetId) => {
    if (followedSheets.includes(sheetId)) {
      setFollowedSheets(followedSheets.filter(id => id !== sheetId))
    } else {
      setFollowedSheets([...followedSheets, sheetId])
    }
  }

  const isFollowing = (sheetId) => {
    return followedSheets.includes(sheetId)
  }

  const mySheetsList = sheets.filter(sheet => followedSheets.includes(sheet.id))

  return (
    <div className="explore-container">
      {/* Header Section */}
      <div className="explore-header">
        <h1 className="explore-title">Track Coding Sheets in One Place</h1>
        <p className="explore-subtitle">Choose from 30+ structured coding paths</p>
      </div>

      {/* Main Tabs */}
      <div className="main-tabs-container">
        {mainTabs.map((tab) => (
          <button
            key={tab.id}
            className={`main-tab-btn ${selectedTab === tab.id ? 'active' : ''}`}
            onClick={() => setSelectedTab(tab.id)}
          >
            {tab.name}
            {tab.id === 'mysheets' && followedSheets.length > 0 && (
              <span className="tab-badge">{followedSheets.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* Explore Sheets Content */}
      {selectedTab === 'explore' && (
        <>
          {/* Search and Filter Bar */}
          <div className="search-filter-bar">
            <div className="search-box">
              <BsSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search sheets..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
            <button className="filter-btn">
              <BsFilter /> Filters
            </button>
          </div>

          {/* Sub Tabs */}
          <div className="tabs-container">
            {exploreTabs.map((tab) => (
              <button
                key={tab.id}
                className={`tab-btn ${exploreSubTab === tab.id ? 'active' : ''}`}
                onClick={() => setExploreSubTab(tab.id)}
              >
                {tab.name}
              </button>
            ))}
          </div>

          {/* Categories Filter */}
          <div className="categories-filter">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-chip ${selectedCategory === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.id)}
              >
                {category.name} <span className="chip-count">({category.count})</span>
              </button>
            ))}
          </div>

          {/* Sheets List */}
          <div className="sheets-list">
            {filteredSheets.map((sheet) => (
              <div key={sheet.id} className="sheet-item">
                <div className="sheet-item-header">
                  <div className="sheet-item-info">
                    <div className="sheet-item-title-row">
                      <h3 className="sheet-item-title">{sheet.title}</h3>
                      {sheet.isPremium && (
                        <span className="premium-tag">
                          <MdOutlineLock /> Premium
                        </span>
                      )}
                    </div>
                    <p className="sheet-item-author">by {sheet.author}</p>
                    <p className="sheet-item-description">{sheet.description}</p>
                  </div>
                  <button 
                    className={`follow-btn ${isFollowing(sheet.id) ? 'following' : ''}`}
                    onClick={() => handleFollowSheet(sheet.id)}
                  >
                    {isFollowing(sheet.id) ? (
                      <>
                        <AiOutlineCheck /> Following
                      </>
                    ) : (
                      <>
                        <AiOutlinePlus /> Follow
                      </>
                    )}
                  </button>
                </div>

                <div className="sheet-item-stats">
                  <div className="stat-item">
                    <span className="stat-label">Questions</span>
                    <span className="stat-value">{sheet.questions}</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Rating</span>
                    <span className="stat-value">
                      <AiOutlineStar className="star-icon" /> {sheet.rating}
                    </span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-label">Users</span>
                    <span className="stat-value">{sheet.users}</span>
                  </div>
                </div>

                <div className="sheet-item-topics">
                  {sheet.topics.slice(0, 4).map((topic, index) => (
                    <span key={index} className="topic-badge">{topic}</span>
                  ))}
                  {sheet.topics.length > 4 && (
                    <span className="topic-badge more">+{sheet.topics.length - 4} more</span>
                  )}
                </div>

                <div className="sheet-item-footer">
                  <div className="progress-info">
                    <span className="progress-text">Progress: {sheet.completed}/{sheet.questions}</span>
                    <div className="mini-progress-bar">
                      <div 
                        className="mini-progress-fill" 
                        style={{ width: `${(sheet.completed / sheet.questions) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                  <button 
                    className="start-btn"
                    onClick={() => handleStartPracticing(sheet.id)}
                  >
                    View Questions
                  </button>
                </div>
              </div>
            ))}
          </div>

          {filteredSheets.length === 0 && (
            <div className="no-results">
              <IoSearchOutline className="no-results-icon" />
              <h3>No sheets found</h3>
              <p>Try adjusting your filters</p>
            </div>
          )}
        </>
      )}

      {/* My Sheets Content */}
      {selectedTab === 'mysheets' && (
        <div className="my-sheets-container">
          <div className="my-sheets-header">
            <h2>My Followed Sheets</h2>
            <p className="my-sheets-subtitle">
              {followedSheets.length} {followedSheets.length === 1 ? 'sheet' : 'sheets'} in your collection
            </p>
          </div>

          {mySheetsList.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">
                <BsBookmark />
              </div>
              <h3>No sheets followed yet</h3>
              <p>Start following sheets from the Explore tab to see them here</p>
              <button 
                className="explore-cta-btn"
                onClick={() => setSelectedTab('explore')}
              >
                Explore Sheets
              </button>
            </div>
          ) : (
            <div className="sheets-list">
              {mySheetsList.map((sheet) => (
                <div key={sheet.id} className="sheet-item">
                  <div className="sheet-item-header">
                    <div className="sheet-item-info">
                      <div className="sheet-item-title-row">
                        <h3 className="sheet-item-title">{sheet.title}</h3>
                        {sheet.isPremium && (
                          <span className="premium-tag">
                            <MdOutlineLock /> Premium
                          </span>
                        )}
                      </div>
                      <p className="sheet-item-author">by {sheet.author}</p>
                      <p className="sheet-item-description">{sheet.description}</p>
                    </div>
                    <button 
                      className="follow-btn following"
                      onClick={() => handleFollowSheet(sheet.id)}
                    >
                      <AiOutlineCheck /> Following
                    </button>
                  </div>

                  <div className="sheet-item-stats">
                    <div className="stat-item">
                      <span className="stat-label">Questions</span>
                      <span className="stat-value">{sheet.questions}</span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Rating</span>
                      <span className="stat-value">
                        <AiOutlineStar className="star-icon" /> {sheet.rating}
                      </span>
                    </div>
                    <div className="stat-item">
                      <span className="stat-label">Users</span>
                      <span className="stat-value">{sheet.users}</span>
                    </div>
                  </div>

                  <div className="sheet-item-topics">
                    {sheet.topics.slice(0, 4).map((topic, index) => (
                      <span key={index} className="topic-badge">{topic}</span>
                    ))}
                    {sheet.topics.length > 4 && (
                      <span className="topic-badge more">+{sheet.topics.length - 4} more</span>
                    )}
                  </div>

                  <div className="sheet-item-footer">
                    <div className="progress-info">
                      <span className="progress-text">Progress: {sheet.completed}/{sheet.questions}</span>
                      <div className="mini-progress-bar">
                        <div 
                          className="mini-progress-fill" 
                          style={{ width: `${(sheet.completed / sheet.questions) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                    <button 
                      className="start-btn"
                      onClick={() => handleStartPracticing(sheet.id)}
                    >
                      View Questions
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
