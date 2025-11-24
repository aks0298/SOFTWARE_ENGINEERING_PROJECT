import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { MdOutlineEmail, MdOutlineLocationOn, MdOutlineSchool, MdEdit, MdSave, MdClose } from 'react-icons/md'
import { HiOutlinePuzzle } from 'react-icons/hi'
import { RiTrophyLine } from 'react-icons/ri'
import Heatmap from './Heatmap'

function StatCard({ title, value }) {
  return (
    <div className="stat-card">
      <div className="stat-title">{title}</div>
      <div className="stat-value">{value}</div>
    </div>
  )
}

export default function Profile() {
  const { isAuthenticated, user } = useAuth()
  const [profileData, setProfileData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({})
  const [platformForm, setPlatformForm] = useState({})
  const [leetcodeStats, setLeetcodeStats] = useState(null)
  const [leetcodeCalendar, setLeetcodeCalendar] = useState(null)
  const [fetchingLeetcode, setFetchingLeetcode] = useState(false)
  const [codechefStats, setCodechefStats] = useState(null)
  const [fetchingCodechef, setFetchingCodechef] = useState(false)
  const [codeforcesStats, setCodeforcesStats] = useState(null)
  const [fetchingCodeforces, setFetchingCodeforces] = useState(false)
  
  // Heatmap states
  const [leetcodeHeatmap, setLeetcodeHeatmap] = useState(null)
  const [codeforcesHeatmap, setCodeforcesHeatmap] = useState(null)
  const [codechefHeatmap, setCodechefHeatmap] = useState(null)

  // Fetch user profile data
  useEffect(() => {
    if (isAuthenticated && user?.id) {
      fetchUserProfile()
    }
  }, [isAuthenticated, user])

  // Fetch LeetCode data when username is available
  useEffect(() => {
    if (profileData?.platforms?.leetcode?.username) {
      fetchLeetcodeData(profileData.platforms.leetcode.username)
    }
  }, [profileData?.platforms?.leetcode?.username])

  // Fetch CodeChef data when username is available
  useEffect(() => {
    if (profileData?.platforms?.codechef?.username) {
      fetchCodechefData(profileData.platforms.codechef.username)
    }
  }, [profileData?.platforms?.codechef?.username])

  // Fetch Codeforces data when username is available
  useEffect(() => {
    if (profileData?.platforms?.codeforces?.username) {
      fetchCodeforcesData(profileData.platforms.codeforces.username)
    }
  }, [profileData?.platforms?.codeforces?.username])

  const fetchUserProfile = async () => {
    setLoading(true)
    try {
      const response = await fetch(`http://localhost:3000/api/user/${user.id}`)
      const data = await response.json()
      
      if (data.success) {
        setProfileData(data.user)
        setEditForm({
          name: data.user.name || '',
          bio: data.user.bio || '',
          country: data.user.country || '',
          college: data.user.college || '',
          degree: data.user.degree || '',
          branch: data.user.branch || '',
          yearOfGraduation: data.user.yearOfGraduation || '',
        })
        setPlatformForm({
          leetcode: data.user.platforms?.leetcode?.username || '',
          codeforces: data.user.platforms?.codeforces?.username || '',
          codechef: data.user.platforms?.codechef?.username || '',
        })
      }
    } catch (error) {
      console.error('Error fetching profile:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLeetcodeData = async (username) => {
    if (!username) return
    
    setFetchingLeetcode(true)
    try {
      // Fetch question count statistics from backend proxy
      const statsResponse = await fetch(`http://localhost:3000/api/platforms/leetcode/stats/${username}`)
      const statsData = await statsResponse.json()

      // Fetch calendar data from backend proxy
      const calendarResponse = await fetch(`http://localhost:3000/api/platforms/leetcode/calendar/${username}`)
      const calendarData = await calendarResponse.json()

      if (statsData.success && statsData.data?.matchedUser) {
        setLeetcodeStats(statsData.data)
        
        // Update database with stats including global rank
        const globalRank = statsData.data.matchedUser?.profile?.ranking || ''
        let solved = 0, easy = 0, medium = 0, hard = 0
        
        if (statsData.data.matchedUser?.submitStats?.acSubmissionNum) {
          statsData.data.matchedUser.submitStats.acSubmissionNum.forEach(item => {
            if (item.difficulty === 'Easy') easy = item.count
            if (item.difficulty === 'Medium') medium = item.count
            if (item.difficulty === 'Hard') hard = item.count
            if (item.difficulty === 'All') solved = item.count
          })
        }
        
        // Update platform stats in database
        await fetch(`http://localhost:3000/api/user/${user.id}/platforms/stats`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            platform: 'leetcode',
            stats: { solved, easy, medium, hard, globalRank }
          })
        })
        
        // Refresh profile to get updated data
        await fetchUserProfile()
      }

      if (calendarData.success && calendarData.data?.matchedUser) {
        setLeetcodeCalendar(calendarData.data.matchedUser.userCalendar)
        
        // Process submission calendar for heatmap
        const submissionCalendar = calendarData.data.matchedUser.userCalendar?.submissionCalendar
        if (submissionCalendar) {
          // Convert the submission calendar string to object
          const heatmapData = {}
          try {
            const calendarObj = JSON.parse(submissionCalendar)
            Object.keys(calendarObj).forEach(timestamp => {
              const date = new Date(parseInt(timestamp) * 1000)
              const dateStr = date.toISOString().split('T')[0]
              heatmapData[dateStr] = calendarObj[timestamp]
            })
            setLeetcodeHeatmap(heatmapData)
          } catch (e) {
            console.error('Error parsing LeetCode submission calendar:', e)
          }
        }
      }
    } catch (error) {
      console.error('Error fetching LeetCode data:', error)
    } finally {
      setFetchingLeetcode(false)
    }
  }

  const fetchCodechefData = async (username) => {
    if (!username) return
    
    setFetchingCodechef(true)
    try {
      // Fetch CodeChef profile from backend scraper
      const response = await fetch(`http://localhost:3000/api/user/codechef/${username}?userId=${user.id}`)
      const data = await response.json()

      if (response.ok && data.success && data.data) {
        setCodechefStats(data.data)
        // Refresh profile to get updated data from database
        await fetchUserProfile()
        
        // Fetch heatmap data
        await fetchCodechefHeatmap(username)
      } else {
        console.error('Failed to fetch CodeChef data:', data.message)
        alert(data.message || 'Failed to fetch CodeChef profile. CodeChef may have limited public data access.')
      }
    } catch (error) {
      console.error('Error fetching CodeChef data:', error)
      alert('Error fetching CodeChef profile. Please check your internet connection and try again.')
    } finally {
      setFetchingCodechef(false)
    }
  }

  const fetchCodeforcesData = async (username) => {
    if (!username) return
    
    setFetchingCodeforces(true)
    try {
      // Fetch Codeforces profile from backend scraper
      const response = await fetch(`http://localhost:3000/api/user/codeforces/${username}?userId=${user.id}`)
      const data = await response.json()

      if (response.ok && data.success && data.data) {
        setCodeforcesStats(data.data)
        // Refresh profile to get updated data from database
        await fetchUserProfile()
        
        // Fetch heatmap data
        await fetchCodeforcesHeatmap(username)
      } else {
        console.error('Failed to fetch Codeforces data:', data.message)
        alert(data.message || 'Failed to fetch Codeforces profile. Please check the username.')
      }
    } catch (error) {
      console.error('Error fetching Codeforces data:', error)
      alert('Error fetching Codeforces profile. Please check your internet connection and try again.')
    } finally {
      setFetchingCodeforces(false)
    }
  }

  const fetchCodeforcesHeatmap = async (username) => {
    if (!username) return
    
    try {
      const response = await fetch(`http://localhost:3000/api/platforms/codeforces/heatmap/${username}`)
      const data = await response.json()

      if (response.ok && data.success && data.data) {
        setCodeforcesHeatmap(data.data.submissionCalendar)
      } else {
        console.warn('Could not fetch Codeforces heatmap:', data.message)
      }
    } catch (error) {
      console.error('Error fetching Codeforces heatmap:', error)
    }
  }

  const fetchCodechefHeatmap = async (username) => {
    if (!username) return
    
    try {
      const response = await fetch(`http://localhost:3000/api/platforms/codechef/heatmap/${username}`)
      const data = await response.json()

      if (response.ok && data.success && data.data) {
        setCodechefHeatmap(data.data.submissionCalendar)
      } else {
        console.warn('Could not fetch CodeChef heatmap:', data.message)
      }
    } catch (error) {
      console.error('Error fetching CodeChef heatmap:', error)
    }
  }

  const handleEditChange = (e) => {
    setEditForm({ ...editForm, [e.target.name]: e.target.value })
  }

  const handlePlatformChange = (e) => {
    setPlatformForm({ ...platformForm, [e.target.name]: e.target.value })
  }

  const handleSaveProfile = async () => {
    try {
      // Update profile details
      const profileResponse = await fetch(`http://localhost:3000/api/user/${user.id}/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editForm),
      })
      
      // Update platform usernames
      const platformResponse = await fetch(`http://localhost:3000/api/user/${user.id}/platforms`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(platformForm),
      })

      if (profileResponse.ok && platformResponse.ok) {
        await fetchUserProfile()
        setIsEditing(false)
        alert('Profile updated successfully!')
      }
    } catch (error) {
      console.error('Error updating profile:', error)
      alert('Failed to update profile')
    }
  }

  // Show login message if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="profile-login-prompt">
        <div className="login-card">
          <div className="login-icon">🔒</div>
          <h2>Please Login</h2>
          <p>You need to be logged in to view your profile</p>
          <a href="/" className="login-btn">Go to Login</a>
        </div>
      </div>
    )
  }

  // Show loading state
  if (loading) {
    return (
      <div className="profile-login-prompt">
        <div className="login-card">
          <div className="login-icon">⏳</div>
          <h2>Loading Profile...</h2>
        </div>
      </div>
    )
  }

  // Show profile data
  if (!profileData) return null

  // Calculate stats from LeetCode API data if available
  let totalQuestions = 0
  let leetcodeEasy = 0
  let leetcodeMedium = 0
  let leetcodeHard = 0

  if (leetcodeStats?.matchedUser?.submitStats?.acSubmissionNum) {
    const submissions = leetcodeStats.matchedUser.submitStats.acSubmissionNum
    submissions.forEach(item => {
      if (item.difficulty === 'Easy') leetcodeEasy = item.count
      if (item.difficulty === 'Medium') leetcodeMedium = item.count
      if (item.difficulty === 'Hard') leetcodeHard = item.count
      if (item.difficulty === 'All') totalQuestions = item.count
    })
  } else {
    // Fallback to database values
    totalQuestions = profileData.platforms?.leetcode?.solved || 0
    leetcodeEasy = profileData.platforms?.leetcode?.easy || 0
    leetcodeMedium = profileData.platforms?.leetcode?.medium || 0
    leetcodeHard = profileData.platforms?.leetcode?.hard || 0
  }

  return (
    <div className="profile-root">
      <aside className="left-column">
        <div className="avatar">
          <img 
            src={profileData.profileImage || 'https://via.placeholder.com/150'} 
            alt={profileData.name || 'User'} 
          />
        </div>
        <h2 className="name">{profileData.name || 'No Name'}</h2>
        <div className="username">@{profileData.email?.split('@')[0]}</div>
        
        <div className="edit-btn-container">
          {!isEditing ? (
            <button className="edit-btn" onClick={() => setIsEditing(true)}>
              <MdEdit /> Edit Profile
            </button>
          ) : (
            <div className="edit-actions">
              <button className="save-btn" onClick={handleSaveProfile}>
                <MdSave /> Save
              </button>
              <button className="cancel-btn" onClick={() => setIsEditing(false)}>
                <MdClose /> Cancel
              </button>
            </div>
          )}
        </div>

        <div className="meta-list">
          <div className="meta-item"><MdOutlineEmail /> {profileData.email}</div>
          {isEditing ? (
            <div className="meta-item edit-field">
              <MdOutlineLocationOn />
              <input
                type="text"
                name="country"
                value={editForm.country}
                onChange={handleEditChange}
                placeholder="Country"
                className="inline-input"
              />
            </div>
          ) : (
            <div className="meta-item"><MdOutlineLocationOn /> {profileData.country || 'Not set'}</div>
          )}
          {isEditing ? (
            <div className="meta-item edit-field">
              <MdOutlineSchool />
              <input
                type="text"
                name="college"
                value={editForm.college}
                onChange={handleEditChange}
                placeholder="College"
                className="inline-input"
              />
            </div>
          ) : (
            <div className="meta-item"><MdOutlineSchool /> {profileData.college || 'Not set'}</div>
          )}
        </div>

        <div className="about">
          <h4>About</h4>
          {isEditing ? (
            <textarea
              name="bio"
              value={editForm.bio}
              onChange={handleEditChange}
              placeholder="Write something about yourself..."
              rows="4"
              className="edit-textarea"
            />
          ) : (
            <p>{profileData.bio || 'No bio available'}</p>
          )}
        </div>

        <div className="about">
          <h4>Problem Solving Stats</h4>
          <p>View coding platform statistics and achievements</p>
        </div>
      </aside>

      <main className="main-column">
        <header className="top-banner">
          <div className="banner-left"><HiOutlinePuzzle /> Showcase Your Problem-Solving Skills</div>
          <div className="banner-right">Connect</div>
        </header>

        <section className="stats-row">
          <StatCard title="Total Questions Solved" value={totalQuestions} />
          <StatCard title="LeetCode Easy" value={leetcodeEasy} />
          <StatCard title="LeetCode Medium" value={leetcodeMedium} />
          <StatCard title="LeetCode Hard" value={leetcodeHard} />
        </section>

        <section className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3>Connected Platforms</h3>
            {!isEditing && profileData.platforms?.leetcode?.username && (
              <button 
                onClick={() => fetchLeetcodeData(profileData.platforms.leetcode.username)}
                disabled={fetchingLeetcode}
                style={{
                  padding: '8px 16px',
                  backgroundColor: fetchingLeetcode ? '#ccc' : '#ffa116',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: fetchingLeetcode ? 'not-allowed' : 'pointer',
                  fontSize: '14px'
                }}
              >
                {fetchingLeetcode ? 'Refreshing...' : 'Refresh LeetCode Stats'}
              </button>
            )}
          </div>
          <div className="platforms-grid">
            {/* LeetCode */}
            <div className="platform-card">
              <div className="platform-header">
                <div className="platform-logo leetcode-logo">LC</div>
                <h4>LeetCode</h4>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  name="leetcode"
                  value={platformForm.leetcode}
                  onChange={handlePlatformChange}
                  placeholder="LeetCode username"
                  className="platform-input"
                />
              ) : (
                <div className="platform-username">
                  {profileData.platforms?.leetcode?.username || 'Not connected'}
                </div>
              )}
              {profileData.platforms?.leetcode?.username && (
                <div className="platform-stats">
                  {fetchingLeetcode ? (
                    <div>Loading stats...</div>
                  ) : leetcodeStats ? (
                    <>
                      <div>Solved: {totalQuestions}</div>
                      <div>Easy: {leetcodeEasy}</div>
                      <div>Medium: {leetcodeMedium}</div>
                      <div>Hard: {leetcodeHard}</div>
                      {leetcodeStats.matchedUser?.profile?.ranking && (
                        <div>Global Rank: {leetcodeStats.matchedUser.profile.ranking}</div>
                      )}
                      {leetcodeCalendar && (
                        <>
                          <div>Streak: {leetcodeCalendar.streak} days</div>
                          <div>Active Days: {leetcodeCalendar.totalActiveDays}</div>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <div>Solved: {profileData.platforms.leetcode.solved}</div>
                      <div>Easy: {profileData.platforms.leetcode.easy}</div>
                      <div>Medium: {profileData.platforms.leetcode.medium}</div>
                      <div>Hard: {profileData.platforms.leetcode.hard}</div>
                      {profileData.platforms.leetcode.globalRank && (
                        <div>Global Rank: {profileData.platforms.leetcode.globalRank}</div>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Codeforces */}
            <div className="platform-card">
              <div className="platform-header">
                <div className="platform-logo codeforces-logo">CF</div>
                <h4>Codeforces</h4>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  name="codeforces"
                  value={platformForm.codeforces}
                  onChange={handlePlatformChange}
                  placeholder="Codeforces username"
                  className="platform-input"
                />
              ) : (
                <div className="platform-username">
                  {profileData.platforms?.codeforces?.username || 'Not connected'}
                </div>
              )}
              {profileData.platforms?.codeforces?.username && (
                <>
                  {!isEditing && (
                    <button 
                      onClick={() => fetchCodeforcesData(profileData.platforms.codeforces.username)}
                      disabled={fetchingCodeforces}
                      style={{
                        width: '100%',
                        padding: '6px 12px',
                        marginTop: '8px',
                        backgroundColor: fetchingCodeforces ? '#ccc' : '#1F8ACB',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: fetchingCodeforces ? 'not-allowed' : 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      {fetchingCodeforces ? 'Fetching...' : 'Refresh Stats'}
                    </button>
                  )}
                  <div className="platform-stats">
                    {fetchingCodeforces ? (
                      <div>Loading stats...</div>
                    ) : (
                      <>
                        {profileData.platforms.codeforces.rating && (
                          <div>Rating: {profileData.platforms.codeforces.rating}</div>
                        )}
                        {profileData.platforms.codeforces.maxRating && (
                          <div>Max: {profileData.platforms.codeforces.maxRating}</div>
                        )}
                        {profileData.platforms.codeforces.globalRank && (
                          <div>Rank: {profileData.platforms.codeforces.globalRank}</div>
                        )}
                      </>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* CodeChef */}
            <div className="platform-card">
              <div className="platform-header">
                <div className="platform-logo codechef-logo">CC</div>
                <h4>CodeChef</h4>
              </div>
              {isEditing ? (
                <input
                  type="text"
                  name="codechef"
                  value={platformForm.codechef}
                  onChange={handlePlatformChange}
                  placeholder="CodeChef username"
                  className="platform-input"
                />
              ) : (
                <div className="platform-username">
                  {profileData.platforms?.codechef?.username || 'Not connected'}
                </div>
              )}
              {profileData.platforms?.codechef?.username && (
                <>
                  {!isEditing && (
                    <button 
                      onClick={() => fetchCodechefData(profileData.platforms.codechef.username)}
                      disabled={fetchingCodechef}
                      style={{
                        width: '100%',
                        padding: '6px 12px',
                        marginTop: '8px',
                        backgroundColor: fetchingCodechef ? '#ccc' : '#5B4638',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: fetchingCodechef ? 'not-allowed' : 'pointer',
                        fontSize: '12px'
                      }}
                    >
                      {fetchingCodechef ? 'Fetching...' : 'Refresh Stats'}
                    </button>
                  )}
                  <div className="platform-stats">
                    {fetchingCodechef ? (
                      <div>Loading stats...</div>
                    ) : (
                      <>
                        {profileData.platforms.codechef.rating && (
                          <div>Rating: {profileData.platforms.codechef.rating}</div>
                        )}
                        {profileData.platforms.codechef.stars && (
                          <div>Stars: {profileData.platforms.codechef.stars}⭐</div>
                        )}
                        {profileData.platforms.codechef.globalRank && (
                          <div>Global Rank: {profileData.platforms.codechef.globalRank}</div>
                        )}
                        {profileData.platforms.codechef.countryRank && (
                          <div>Country Rank: {profileData.platforms.codechef.countryRank}</div>
                        )}
                        {profileData.platforms.codechef.problemsSolved && (
                          <div>Problems: {profileData.platforms.codechef.problemsSolved}</div>
                        )}
                      </>
                    )}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <section className="card">
          <h3>Education Details</h3>
          {isEditing ? (
            <div className="education-form">
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={editForm.name}
                  onChange={handleEditChange}
                  placeholder="Full Name"
                />
              </div>
              <div className="form-group">
                <label>Degree</label>
                <input
                  type="text"
                  name="degree"
                  value={editForm.degree}
                  onChange={handleEditChange}
                  placeholder="e.g., B.Tech, M.Tech"
                />
              </div>
              <div className="form-group">
                <label>Branch</label>
                <input
                  type="text"
                  name="branch"
                  value={editForm.branch}
                  onChange={handleEditChange}
                  placeholder="e.g., Computer Science"
                />
              </div>
              <div className="form-group">
                <label>Graduation Year</label>
                <input
                  type="number"
                  name="yearOfGraduation"
                  value={editForm.yearOfGraduation}
                  onChange={handleEditChange}
                  placeholder="e.g., 2024"
                />
              </div>
            </div>
          ) : (
            <div className="education-details">
              <div><strong>Degree:</strong> {profileData.degree || 'Not set'}</div>
              <div><strong>Branch:</strong> {profileData.branch || 'Not set'}</div>
              <div><strong>College:</strong> {profileData.college || 'Not set'}</div>
              <div><strong>Graduation Year:</strong> {profileData.yearOfGraduation || 'Not set'}</div>
            </div>
          )}
        </section>

        <section className="card">
          <h3>Awards & Achievements</h3>
          {leetcodeCalendar?.dccBadges && leetcodeCalendar.dccBadges.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))', gap: '16px', padding: '20px 0' }}>
              {leetcodeCalendar.dccBadges.map((badge, index) => (
                <div key={index} style={{ textAlign: 'center' }}>
                  <img 
                    src={badge.badge.icon} 
                    alt={badge.badge.name}
                    style={{ width: '60px', height: '60px', marginBottom: '8px' }}
                  />
                  <div style={{ fontSize: '12px', color: '#666' }}>
                    {badge.badge.name}
                  </div>
                  <div style={{ fontSize: '10px', color: '#999', marginTop: '4px' }}>
                    {new Date(badge.timestamp * 1000).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#666' }}>
              <RiTrophyLine style={{ fontSize: '48px', marginBottom: '16px', color: '#ffd700' }} />
              <div>0</div>
              <div style={{ marginTop: '8px' }}>
                {fetchingLeetcode ? 'Loading badges...' : 'No Badge found'}
              </div>
            </div>
          )}
        </section>

        {/* Heatmaps Section */}
        <section className="card">
          <h3>Coding Activity Heatmaps</h3>
          
          {/* LeetCode Heatmap */}
          {profileData?.platforms?.leetcode?.username && leetcodeHeatmap && Object.keys(leetcodeHeatmap).length > 0 && (
            <Heatmap data={leetcodeHeatmap} platform="LeetCode" />
          )}
          
          {/* Codeforces Heatmap */}
          {profileData?.platforms?.codeforces?.username && codeforcesHeatmap && Object.keys(codeforcesHeatmap).length > 0 && (
            <Heatmap data={codeforcesHeatmap} platform="Codeforces" />
          )}
          
          {/* CodeChef Heatmap - with note about limited availability */}
          {profileData?.platforms?.codechef?.username && (
            <>
              {codechefHeatmap && Object.keys(codechefHeatmap).length > 0 ? (
                <Heatmap data={codechefHeatmap} platform="CodeChef" />
              ) : (
                <div style={{ 
                  padding: '20px', 
                  marginTop: '16px',
                  backgroundColor: '#fff3cd',
                  border: '1px solid #ffc107',
                  borderRadius: '8px',
                  color: '#856404'
                }}>
                  <strong>ℹ️ CodeChef Activity Data:</strong>
                  <p style={{ marginTop: '8px', marginBottom: '0', fontSize: '14px' }}>
                    CodeChef heatmap data is not publicly accessible without authentication. 
                    Your profile stats are still tracked, but activity visualization is limited.
                  </p>
                </div>
              )}
            </>
          )}

          {!leetcodeHeatmap && !codeforcesHeatmap && !profileData?.platforms?.codechef?.username && (
            <div style={{ textAlign: 'center', padding: '40px 0', color: '#666' }}>
              <HiOutlinePuzzle style={{ fontSize: '48px', marginBottom: '16px', color: '#4CAF50' }} />
              <div>No activity data available</div>
              <div style={{ marginTop: '8px', fontSize: '14px' }}>
                Connect your coding platforms and refresh stats to see your activity heatmaps
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
