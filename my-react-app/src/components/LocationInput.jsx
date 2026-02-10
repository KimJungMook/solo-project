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
            placeholder="여행하고 싶은 지역을 입력하세요 (예: 서울, 부산, 제주)"
            className="location-input"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="submit-button"
            disabled={isLoading || !inputValue.trim()}
          >
            {isLoading ? '검색 중...' : '경로 찾기'}
          </button>
        </div>
      </form>
      <div className="quick-locations">
        <span className="quick-label">빠른 선택:</span>
        {['서울', '부산', '제주'].map((city) => (
          <button
            key={city}
            onClick={() => {
              setInputValue(city)
              onSubmit(city)
            }}
            className="quick-button"
            disabled={isLoading}
          >
            {city}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LocationInput
