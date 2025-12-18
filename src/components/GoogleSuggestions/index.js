// Write your code here
// GoogleSuggestions/index.js
import React, { Component } from 'react'
import SuggestionItem from '../SuggestionItem'
import './index.css'

class GoogleSuggestions extends Component {
  state = {
    searchInput: '',
  }

  onChangeInput = event => {
    this.setState({ searchInput: event.target.value })
  }

  onSelectSuggestion = suggestion => {
    this.setState({ searchInput: suggestion })
  }

  render() {
    const { suggestionsList } = this.props
    const { searchInput } = this.state

    const filteredSuggestions = suggestionsList.filter(suggestion =>
      suggestion.suggestion.toLowerCase().includes(searchInput.toLowerCase())
    )

    return (
      <div className="app-container">
        <div className="google-suggestions-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/google-logo.png"
            alt="google logo"
            className="google-logo"
          />
          <div className="search-box-container">
            <div className="search-input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/google-search-icon.png"
                alt="search icon"
                className="search-icon"
              />
              <input
                type="search"
                className="search-input"
                placeholder="Search Google"
                value={searchInput}
                onChange={this.onChangeInput}
              />
            </div>
            <ul className="suggestions-list">
              {filteredSuggestions.map(each => (
                <SuggestionItem
                  key={each.id}
                  suggestionDetails={each}
                  onSelectSuggestion={this.onSelectSuggestion}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    )
  }
}

export default GoogleSuggestions
