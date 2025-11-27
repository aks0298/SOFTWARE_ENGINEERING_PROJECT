import React, { useState } from 'react'

const DIFFICULTIES = ['Easy', 'Medium', 'Hard']

export default function StudyAnalysis() {
  const [questions, setQuestions] = useState([])
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    difficulty: 'Easy',
    topic: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

  const handleChange = (e) => {
    const { name, value } = e.target
    setNewQuestion(q => ({ ...q, [name]: value }))
  }

  const addQuestion = () => {
    if (!newQuestion.title.trim() || !newQuestion.topic.trim()) return
    setQuestions(list => [...list, { ...newQuestion }])
    setNewQuestion({ title: '', difficulty: 'Easy', topic: '' })
  }

  const removeQuestion = (index) => {
    setQuestions(list => list.filter((_, i) => i !== index))
  }

  const analyze = async () => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const response = await fetch(`${apiBase}/api/study/analyze`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completedQuestions: questions })
      })
      const data = await response.json()
      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Failed to analyze')
      }
      setResult(data.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="study-analysis-container">
      <h1>AI Study Analysis</h1>
      <p className="subtitle">Provide solved/attempted questions (core fields only) for recommendations.</p>

      <div className="add-question-card">
        <h2>Add Question</h2>
        <div className="form-grid">
          <input name="title" placeholder="Title" value={newQuestion.title} onChange={handleChange} />
          <input name="topic" placeholder="Topic (e.g. Arrays, DP)" value={newQuestion.topic} onChange={handleChange} />
          <select name="difficulty" value={newQuestion.difficulty} onChange={handleChange}>
            {DIFFICULTIES.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <button className="btn-primary" onClick={addQuestion} disabled={!newQuestion.title || !newQuestion.topic}>Add</button>
      </div>

      <div className="questions-list">
        <h2>Questions ({questions.length})</h2>
        {questions.length === 0 && <p className="empty">No questions added yet.</p>}
        {questions.length > 0 && (
          <table className="questions-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Title</th>
                <th>Topic</th>
                <th>Difficulty</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q, i) => (
                <tr key={i}>
                  <td>{i + 1}</td>
                  <td>{q.title}</td>
                  <td>{q.topic}</td>
                  <td>{q.difficulty}</td>
                  <td><button className="btn-small danger" onClick={() => removeQuestion(i)}>×</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="actions">
          <button className="btn-secondary" onClick={() => setQuestions([])} disabled={questions.length === 0}>Clear All</button>
          <button className="btn-primary" onClick={analyze} disabled={questions.length === 0 || loading}>{loading ? 'Analyzing...' : 'Analyze with AI'}</button>
        </div>
        {error && <div className="error-box">{error}</div>}
      </div>

      {result && (
        <div className="analysis-result">
          <h2>Analysis Summary</h2>
          <div className="summary-sections">
            <div>
              <h3>Strengths</h3>
              <ul>{result.analysis_summary.strengths.map((s,i)=><li key={i}>{s}</li>)}</ul>
            </div>
            <div>
              <h3>Weaknesses</h3>
              <ul>{result.analysis_summary.weaknesses.map((s,i)=><li key={i}>{s}</li>)}</ul>
            </div>
            <div>
              <h3>Missing Topics</h3>
              <ul>{result.analysis_summary.missing_topics.map((s,i)=><li key={i}>{s}</li>)}</ul>
            </div>
          </div>
          <h2>Next Study Plan</h2>
          <div className="study-plan-grid">
            {result.next_study_plan.map((plan, idx) => (
              <div key={idx} className="plan-card">
                <div className="plan-header">
                  <h3>{plan.topic}</h3>
                  <span className="priority-tag">Priority {plan.priority}/10</span>
                </div>
                <p className="reason">{plan.reason}</p>
                <div className="actions-list">
                  <strong>Recommended Actions:</strong>
                  <ul>{plan.recommended_actions.map((a,i)=><li key={i}>{a}</li>)}</ul>
                </div>
                <div className="questions-suggested">
                  <strong>Suggested Questions:</strong>
                  <ul>
                    {plan.suggested_questions.map((q,i)=>(
                      <li key={i}>
                        {q.link && q.link !== 'Search on platform' ? (
                          <a href={q.link} target="_blank" rel="noopener noreferrer">{q.title}</a>
                        ) : q.title}
                        <span className="source">{q.source}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          {result.metadata && (
            <div className="meta">Analyzed {result.metadata.questionsAnalyzed} questions · Model {result.metadata.model}</div>
          )}
        </div>
      )}
    </div>
  )
}
