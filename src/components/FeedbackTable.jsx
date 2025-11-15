import React from 'react'
import './FeedbackTable.css'

const FeedbackTable = ({ feedbacks, loading, onRefresh, ratingFilter, onRatingFilterChange, onExportCSV }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getRatingColor = (rating) => {
    if (rating >= 4) return '#4caf50'
    if (rating >= 3) return '#ff9800'
    return '#f44336'
  }

  if (loading) {
    return (
      <div className="feedback-table">
        <div className="table-header">
          <h2>All Feedbacks</h2>
          <div className="table-actions">
            <button onClick={onRefresh} className="refresh-btn">Refresh</button>
          </div>
        </div>
        <div className="loading">Loading feedbacks...</div>
      </div>
    )
  }

  return (
    <div className="feedback-table">
      <div className="table-header">
        <h2>All Feedbacks</h2>
        <div className="table-actions">
          <button onClick={onRefresh} className="refresh-btn">Refresh</button>
          <button onClick={onExportCSV} className="export-btn">Export CSV</button>
        </div>
      </div>

      <div className="filter-section">
        <label htmlFor="rating-filter">Filter by Rating:</label>
        <select 
          id="rating-filter"
          value={ratingFilter} 
          onChange={(e) => onRatingFilterChange(e.target.value)}
          className="rating-filter"
        >
          <option value="">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
        {ratingFilter && (
          <span className="filter-info">
            Showing {feedbacks.length} feedback{feedbacks.length !== 1 ? 's' : ''} with {ratingFilter} star{ratingFilter !== '1' ? 's' : ''}
          </span>
        )}
      </div>
      
      {feedbacks.length === 0 ? (
        <div className="empty-state">
          <p>
            {ratingFilter 
              ? `No feedbacks found with ${ratingFilter} star${ratingFilter !== '1' ? 's' : ''} rating.`
              : 'No feedbacks yet. Be the first to submit feedback!'
            }
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Rating</th>
                <th>Message</th>
                <th>Created At</th>
              </tr>
            </thead>
            <tbody>
              {feedbacks.map((feedback) => (
                <tr key={feedback.id}>
                  <td className="name-cell">{feedback.name}</td>
                  <td className="email-cell">{feedback.email}</td>
                  <td>
                    <span 
                      className="rating-badge"
                      style={{ backgroundColor: getRatingColor(feedback.rating) }}
                    >
                      {feedback.rating} ⭐
                    </span>
                  </td>
                  <td className="message-cell">{feedback.message}</td>
                  <td className="date-cell">{formatDate(feedback.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default FeedbackTable
