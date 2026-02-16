import { useState } from 'react'
import './LocationInput.css'

function LocationInput({ onSubmit, isLoading }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onSubmit(inputValue.trim())
    }
  }

  return (
    <div className="location-input-container">
      <form onSubmit={handleSubmit} className="location-form">
        <div className="input-wrapper">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="어디서 데이트할까요? (예: 홍대, 강남)"
            className="location-input"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="submit-button"
            disabled={isLoading || !inputValue.trim()}
          >
            {isLoading ? '찾는 중...' : '코스 추천받기'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default LocationInput
