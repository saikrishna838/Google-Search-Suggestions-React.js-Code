// Write your code here
// SuggestionItem/index.js
import React from 'react'
import './index.css'

const SuggestionItem = ({ suggestionDetails, onSelectSuggestion }) => {
  const { suggestion } = suggestionDetails

  const handleClick = () => {
    onSelectSuggestion(suggestion)
  }

  return (
    <li className="suggestion-item">
      <p className="suggestion-text">{suggestion}</p>
      <button
        type="button"
        className="arrow-button"
        onClick={handleClick}
        data-testid="arrow"
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/diagonal-arrow-left-up.png"
          alt="arrow"
          className="arrow-icon"
        />
      </button>
    </li>
  )
}

export default SuggestionItem
