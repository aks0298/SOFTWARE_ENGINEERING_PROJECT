import React, { useMemo } from 'react'
import './Heatmap.css'

const Heatmap = ({ data, platform }) => {
  // Helper functions defined first
  const getLevel = (count) => {
    if (count === 0) return 0
    if (count <= 2) return 1
    if (count <= 5) return 2
    if (count <= 10) return 3
    return 4
  }

  const getColor = (level) => {
    const colors = {
      0: 'rgba(255,255,255,0.03)',
      1: 'rgba(99,102,241,0.3)',
      2: 'rgba(99,102,241,0.5)',
      3: 'rgba(99,102,241,0.7)',
      4: 'rgba(99,102,241,0.9)'
    }
    return colors[level] || colors[0]
  }

  // Process the heatmap data to create a calendar view
  const processedData = useMemo(() => {
    if (!data) return []

    const today = new Date()
    const oneYearAgo = new Date()
    oneYearAgo.setFullYear(today.getFullYear() - 1)

    const weeks = []
    let currentWeek = []
    let currentDate = new Date(oneYearAgo)

    // Start from the first Sunday before or on the date one year ago
    while (currentDate.getDay() !== 0) {
      currentDate.setDate(currentDate.getDate() - 1)
    }

    while (currentDate <= today) {
      const dateStr = currentDate.toISOString().split('T')[0]
      const count = data[dateStr] || 0

      currentWeek.push({
        date: new Date(currentDate),
        dateStr,
        count,
        level: getLevel(count)
      })

      if (currentDate.getDay() === 6) {
        weeks.push(currentWeek)
        currentWeek = []
      }

      currentDate.setDate(currentDate.getDate() + 1)
    }

    if (currentWeek.length > 0) {
      weeks.push(currentWeek)
    }

    return weeks
  }, [data])

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

  const totalSubmissions = useMemo(() => {
    if (!data) return 0
    return Object.values(data).reduce((sum, count) => sum + count, 0)
  }, [data])

  const totalDays = useMemo(() => {
    if (!data) return 0
    return Object.values(data).filter(count => count > 0).length
  }, [data])

  return (
    <div className="heatmap-container">
      <div className="heatmap-header">
        <div className="heatmap-title">
          <span className="platform-badge">{platform}</span>
          <h3>Activity Heatmap</h3>
        </div>
        <div className="heatmap-stats">
          <div className="stat-box">
            <div className="stat-number">{totalSubmissions}</div>
            <div className="stat-text">Total Submissions</div>
          </div>
          <div className="stat-box">
            <div className="stat-number">{totalDays}</div>
            <div className="stat-text">Active Days</div>
          </div>
        </div>
      </div>
      
      <div className="heatmap-graph">
        <div className="heatmap-months">
          {processedData.map((week, weekIndex) => {
            const firstDay = week[0]
            if (firstDay && firstDay.date.getDate() <= 7 && weekIndex % 4 === 0) {
              return (
                <div key={weekIndex} className="heatmap-month-label">
                  {months[firstDay.date.getMonth()]}
                </div>
              )
            }
            return <div key={weekIndex} className="heatmap-month-label"></div>
          })}
        </div>

        <div className="heatmap-body">
          <div className="heatmap-days">
            {days.map((day, index) => (
              index % 2 === 1 && <div key={day} className="heatmap-day-label">{day}</div>
            ))}
          </div>

          <div className="heatmap-weeks">
            {processedData.map((week, weekIndex) => (
              <div key={weekIndex} className="heatmap-week">
                {week.map((day, dayIndex) => (
                  <div
                    key={dayIndex}
                    className="heatmap-day"
                    style={{ backgroundColor: getColor(day.level) }}
                    title={`${day.dateStr}: ${day.count} submission${day.count !== 1 ? 's' : ''}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="heatmap-legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map(level => (
          <div
            key={level}
            className="heatmap-legend-box"
            style={{ backgroundColor: getColor(level) }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  )
}

export default Heatmap
