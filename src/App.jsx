import React, { useState, useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import Login from './components/Login'
import FeedbackForm from './components/FeedbackForm'
import FeedbackTable from './components/FeedbackTable'
import AnalyticsCards from './components/AnalyticsCards'
import './App.css'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'

function App() {
  const { token, logout, username } = useAuth()
  const [feedbacks, setFeedbacks] = useState([])
  const [stats, setStats] = useState({
    total: 0,
    average: 0,
    positive: 0,
    negative: 0
  })
  const [loading, setLoading] = useState(false)
  const [ratingFilter, setRatingFilter] = useState('')

  const getAuthHeaders = () => {
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  }

  const fetchFeedbacks = async (rating = '') => {
    try {
      setLoading(true)
      const url = rating 
        ? `${API_BASE_URL}/api/feedback?rating=${rating}`
        : `${API_BASE_URL}/api/feedback`
      
      const response = await fetch(url, {
        headers: getAuthHeaders()
      })
      
      if (response.status === 401) {
        logout()
        return
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setFeedbacks(data)
    } catch (error) {
      console.error('Error fetching feedbacks:', error)
      if (error.message.includes('401') || error.message.includes('403')) {
        logout()
      }
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/stats`, {
        headers: getAuthHeaders()
      })
      
      if (response.status === 401) {
        logout()
        return
      }
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      setStats(data)
    } catch (error) {
      console.error('Error fetching stats:', error)
      if (error.message.includes('401') || error.message.includes('403')) {
        logout()
      }
    }
  }

  useEffect(() => {
    if (token) {
      fetchFeedbacks(ratingFilter)
      fetchStats()
    }
  }, [token, ratingFilter])

  const handleFeedbackSubmit = async () => {
    await fetchFeedbacks(ratingFilter)
    await fetchStats()
  }

  const handleRatingFilterChange = (rating) => {
    setRatingFilter(rating)
  }

  const handleExportCSV = async () => {
    try {
      const url = ratingFilter 
        ? `${API_BASE_URL}/api/feedback/export?rating=${ratingFilter}`
        : `${API_BASE_URL}/api/feedback/export`
      
      const response = await fetch(url, {
        headers: getAuthHeaders()
      })
      
      if (response.status === 401) {
        logout()
        return
      }
      
      const blob = await response.blob()
      const downloadUrl = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = downloadUrl
      link.download = 'feedbacks.csv'
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(downloadUrl)
    } catch (error) {
      console.error('Error exporting CSV:', error)
      alert('Failed to export CSV. Please try again.')
    }
  }

  if (!token) {
    return <Login />
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-content">
            <div>
              <h1>Feedback Management Dashboard</h1>
              <p>Collect and analyze customer feedback</p>
            </div>
            <div className="header-actions">
              <span className="username">Welcome, {username}</span>
              <button onClick={logout} className="logout-btn">Logout</button>
            </div>
          </div>
        </header>

        <AnalyticsCards stats={stats} />

        <div className="content-grid">
          <div className="form-section">
            <FeedbackForm onSubmit={handleFeedbackSubmit} apiUrl={API_BASE_URL} />
          </div>

          <div className="table-section">
            <FeedbackTable 
              feedbacks={feedbacks} 
              loading={loading}
              onRefresh={() => fetchFeedbacks(ratingFilter)}
              ratingFilter={ratingFilter}
              onRatingFilterChange={handleRatingFilterChange}
              onExportCSV={handleExportCSV}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
