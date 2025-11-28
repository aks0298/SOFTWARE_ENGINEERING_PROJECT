import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaGoogle, FaMicrosoft, FaAmazon, FaApple, FaUber } from 'react-icons/fa'
import { SiNetflix, SiAdobe, SiAirbnb, SiMeta } from 'react-icons/si'
import { HiOutlineGlobeAlt } from 'react-icons/hi'
import { AiOutlineStar, AiOutlinePlus, AiOutlineCheck, AiOutlineDelete } from 'react-icons/ai'
import { BsBookmark, BsSearch, BsFilter, BsLink45Deg } from 'react-icons/bs'
import { IoSearchOutline } from 'react-icons/io5'
import { MdOutlineLock, MdEdit, MdSave, MdClose } from 'react-icons/md'

export default function ExploreSheets() {
  const navigate = useNavigate()
  const [selectedTab, setSelectedTab] = useState('explore')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [followedSheets, setFollowedSheets] = useState([])
  const [customSheets, setCustomSheets] = useState([])
  const [isCreatingSheet, setIsCreatingSheet] = useState(false)
  const [editingSheetId, setEditingSheetId] = useState(null)
  const [currentSheet, setCurrentSheet] = useState({
    title: '',
    description: '',
    questions: []
  })
  const [currentQuestion, setCurrentQuestion] = useState({
    title: '',
    link: '',
    notes: ''
  })

  const categories = [
    { id: 'all', name: 'All Sheets', count: 30 },
    { id: 'company', name: 'Company Wise', count: 15 },
    { id: 'topic', name: 'Topic Wise', count: 10 },
    { id: 'difficulty', name: 'Difficulty Based', count: 5 },
  ]

  const mainTabs = [
    { id: 'explore', name: 'Explore Sheets' },
    { id: 'mysheets', name: 'My Sheets' },
    { id: 'custom', name: 'Create Custom' },
  ]

  const exploreTabs = [
    { id: 'popular', name: 'Popular' },
    { id: 'company', name: 'Company Wise' },
    { id: 'trending', name: 'Trending' },
    { id: 'new', name: 'New' },
  ]

  const [exploreSubTab, setExploreSubTab] = useState('popular')

  // Load custom sheets from localStorage on mount
  useEffect(() => {
    const savedSheets = localStorage.getItem('customSheets')
    if (savedSheets) {
      try {
        setCustomSheets(JSON.parse(savedSheets))
      } catch (error) {
        console.error('Error loading custom sheets:', error)
      }
    }
  }, [])

  // Save custom sheets to localStorage whenever they change
  useEffect(() => {
    if (customSheets.length > 0) {
      localStorage.setItem('customSheets', JSON.stringify(customSheets))
    }
  }, [customSheets])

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
      author: 'CodeTrace',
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
      author: 'CodeTrace',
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
      author: 'CodeTrace',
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
      author: 'CodeTrace',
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
      author: 'CodeTrace',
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
      author: 'CodeTrace',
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

  const handleAddQuestion = () => {
    if (currentQuestion.title && currentQuestion.link) {
      setCurrentSheet({
        ...currentSheet,
        questions: [...currentSheet.questions, { ...currentQuestion, id: Date.now() }]
      })
      setCurrentQuestion({ title: '', link: '', notes: '' })
    }
  }

  const handleRemoveQuestion = (questionId) => {
    setCurrentSheet({
      ...currentSheet,
      questions: currentSheet.questions.filter(q => q.id !== questionId)
    })
  }

  const handleEditSheet = (sheet) => {
    setCurrentSheet(sheet)
    setEditingSheetId(sheet.id)
    setIsCreatingSheet(true)
  }

  const handleSaveCustomSheet = () => {
    if (currentSheet.title && currentSheet.questions.length > 0) {
      if (editingSheetId) {
        // Update existing sheet
        setCustomSheets(customSheets.map(sheet => 
          sheet.id === editingSheetId ? currentSheet : sheet
        ))
        alert('Custom sheet updated successfully!')
      } else {
        // Create new sheet
        const newSheet = {
          ...currentSheet,
          id: `custom-${Date.now()}`,
          author: 'You',
          completed: 0,
          rating: 0,
          users: '1',
          isPremium: false,
          category: 'custom',
          topics: ['Custom'],
          isCustom: true
        }
        setCustomSheets([...customSheets, newSheet])
        alert('Custom sheet created successfully!')
      }
      setCurrentSheet({ title: '', description: '', questions: [] })
      setEditingSheetId(null)
      setIsCreatingSheet(false)
    }
  }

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

      {/* Create Custom Sheet Content */}
      {selectedTab === 'custom' && (
        <div className="custom-sheet-container">
          <div className="custom-sheet-header">
            <h2>Create Your Custom Question Sheet</h2>
            <p className="custom-sheet-subtitle">
              Build your personalized collection of coding problems by adding question links, titles, and notes
            </p>
          </div>

          {!isCreatingSheet ? (
            <div className="create-sheet-prompt">
              <div className="prompt-icon">
                <BsLink45Deg />
              </div>
              <h3>Start Building Your Custom Sheet</h3>
              <p>Create a curated list of questions tailored to your learning goals</p>
              <button 
                className="create-sheet-btn"
                onClick={() => setIsCreatingSheet(true)}
              >
                <AiOutlinePlus /> New Custom Sheet
              </button>

              {customSheets.length > 0 && (
                <div className="existing-custom-sheets">
                  <h4>Your Custom Sheets ({customSheets.length})</h4>
                  <div className="sheets-list">
                    {customSheets.map((sheet) => (
                      <div key={sheet.id} className="sheet-item custom">
                        <div className="sheet-item-header">
                          <div className="sheet-item-info">
                            <h3 className="sheet-item-title">{sheet.title}</h3>
                            <p className="sheet-item-author">by {sheet.author}</p>
                            <p className="sheet-item-description">{sheet.description || 'Custom question sheet'}</p>
                          </div>
                          <div className="sheet-actions">
                            <button 
                              className="edit-btn"
                              onClick={() => handleEditSheet(sheet)}
                            >
                              <MdEdit /> Edit
                            </button>
                            <button 
                              className="delete-btn"
                              onClick={() => setCustomSheets(customSheets.filter(s => s.id !== sheet.id))}
                            >
                              <AiOutlineDelete /> Delete
                            </button>
                          </div>
                        </div>
                        <div className="sheet-item-stats">
                          <div className="stat-item">
                            <span className="stat-label">Questions</span>
                            <span className="stat-value">{sheet.questions.length}</span>
                          </div>
                        </div>
                        <div className="sheet-item-footer">
                          <button 
                            className="start-btn"
                            onClick={() => navigate(`/question-tracker?sheet=${sheet.id}`)}
                          >
                            View Questions
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="sheet-creator">
              <div className="creator-header">
                <h2>{editingSheetId ? 'Edit Custom Sheet' : 'Create New Custom Sheet'}</h2>
                <button 
                  className="back-btn"
                  onClick={() => {
                    setIsCreatingSheet(false)
                    setEditingSheetId(null)
                    setCurrentSheet({ title: '', description: '', questions: [] })
                    setCurrentQuestion({ title: '', link: '', notes: '' })
                  }}
                >
                  <MdClose /> Cancel
                </button>
              </div>

              <div className="sheet-info-form">
                <div className="form-section">
                  <h3>Sheet Details</h3>
                  <div className="form-group">
                    <label>Sheet Title *</label>
                    <input
                      type="text"
                      placeholder="e.g., My FAANG Preparation"
                      value={currentSheet.title}
                      onChange={(e) => setCurrentSheet({ ...currentSheet, title: e.target.value })}
                      className="form-input"
                    />
                  </div>
                  <div className="form-group">
                    <label>Description (Optional)</label>
                    <textarea
                      placeholder="Brief description of your sheet..."
                      value={currentSheet.description}
                      onChange={(e) => setCurrentSheet({ ...currentSheet, description: e.target.value })}
                      className="form-textarea"
                      rows="3"
                    />
                  </div>
                </div>

                <div className="form-section">
                  <h3>Add Questions</h3>
                  <div className="question-form">
                    <div className="form-group">
                      <label>Question Title *</label>
                      <input
                        type="text"
                        placeholder="e.g., Two Sum, Valid Parentheses"
                        value={currentQuestion.title}
                        onChange={(e) => setCurrentQuestion({ ...currentQuestion, title: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Question Link *</label>
                      <input
                        type="url"
                        placeholder="https://leetcode.com/problems/..."
                        value={currentQuestion.link}
                        onChange={(e) => setCurrentQuestion({ ...currentQuestion, link: e.target.value })}
                        className="form-input"
                      />
                    </div>
                    <div className="form-group">
                      <label>Notes (Optional)</label>
                      <textarea
                        placeholder="Add notes, hints, or key concepts..."
                        value={currentQuestion.notes}
                        onChange={(e) => setCurrentQuestion({ ...currentQuestion, notes: e.target.value })}
                        className="form-textarea"
                        rows="2"
                      />
                    </div>
                    <button 
                      className="add-question-btn"
                      onClick={handleAddQuestion}
                      disabled={!currentQuestion.title || !currentQuestion.link}
                    >
                      <AiOutlinePlus /> Add Question
                    </button>
                  </div>
                </div>

                {currentSheet.questions.length > 0 && (
                  <div className="questions-list-section">
                    <h3>Questions Added ({currentSheet.questions.length})</h3>
                    <div className="questions-preview">
                      {currentSheet.questions.map((question, index) => (
                        <div key={question.id} className="question-card">
                          <div className="question-number">{index + 1}</div>
                          <div className="question-content">
                            <h4 className="question-title">{question.title}</h4>
                            <a 
                              href={question.link} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="question-link"
                            >
                              <BsLink45Deg /> {question.link}
                            </a>
                            {question.notes && (
                              <p className="question-notes">
                                <strong>Notes:</strong> {question.notes}
                              </p>
                            )}
                          </div>
                          <button 
                            className="remove-question-btn"
                            onClick={() => handleRemoveQuestion(question.id)}
                          >
                            <AiOutlineDelete />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="creator-actions">
                  <button 
                    className="save-sheet-btn"
                    onClick={handleSaveCustomSheet}
                    disabled={!currentSheet.title || currentSheet.questions.length === 0}
                  >
                    <MdSave /> {editingSheetId ? 'Update Sheet' : 'Save Custom Sheet'}
                  </button>
                  <p className="helper-text">
                    {!currentSheet.title && 'Please add a sheet title. '}
                    {currentSheet.questions.length === 0 && 'Add at least one question to create the sheet.'}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
