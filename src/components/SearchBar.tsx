import { useState } from 'react'
import '../styles/SearchBar.css'

interface SearchBarProps {
  onSearch: (location: string) => void
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [searchInput, setSearchInput] = useState('')
  const [suggestions, setSuggestions] = useState<string[]>([])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearchInput(value)

    // Mock suggestions - in a real app, you'd call an API
    if (value.length > 2) {
      const mockSuggestions = [
        `${value}`,
        `${value} City`,
        `${value}, USA`,
        `${value}, UK`,
      ]
      setSuggestions(mockSuggestions)
    } else {
      setSuggestions([])
    }
  }

  const handleSearch = (location: string) => {
    if (location.trim()) {
      onSearch(location)
      setSearchInput('')
      setSuggestions([])
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch(searchInput)
    }
  }

  return (
    <div className="search-bar">
      <div className="search-input-wrapper">
        <input
          type="text"
          placeholder="Search for a location..."
          value={searchInput}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          className="search-input"
        />
        <button onClick={() => handleSearch(searchInput)} className="search-button">
          🔍
        </button>
      </div>

      {suggestions.length > 0 && (
        <div className="suggestions-list">
          {suggestions.map((suggestion, index) => (
            <div
              key={index}
              className="suggestion-item"
              onClick={() => handleSearch(suggestion)}
            >
              📍 {suggestion}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
