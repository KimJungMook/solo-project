import { useState } from 'react'
import './App.css'
import LocationInput from './components/LocationInput'
import AttractionList from './components/AttractionList'
import RouteMap from './components/RouteMap'
import RouteOptimizer from './utils/routeOptimizer'

function App() {
  const [location, setLocation] = useState('')
  const [attractions, setAttractions] = useState([])
  const [optimizedRoute, setOptimizedRoute] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  const handleLocationSubmit = async (locationName) => {
    setIsLoading(true)
    setLocation(locationName)

    // 명소 추천 (실제로는 API 호출)
    const recommendedAttractions = getRecommendedAttractions(locationName)
    setAttractions(recommendedAttractions)

    // 경로 최적화
    if (recommendedAttractions.length > 0) {
      const optimized = RouteOptimizer.optimizeRoute(recommendedAttractions)
      setOptimizedRoute(optimized)
    }

    setIsLoading(false)
  }

  const getRecommendedAttractions = (locationName) => {
    // 샘플 명소 데이터 (실제로는 API에서 가져옴)
    const sampleAttractions = {
      '서울': [
        { id: 1, name: '경복궁', lat: 37.5796, lng: 126.9770, category: '역사', rating: 4.5 },
        { id: 2, name: '남산타워', lat: 37.5512, lng: 126.9882, category: '관광', rating: 4.7 },
        { id: 3, name: '명동', lat: 37.5636, lng: 126.9826, category: '쇼핑', rating: 4.3 },
        { id: 4, name: '인사동', lat: 37.5735, lng: 126.9868, category: '문화', rating: 4.4 },
        { id: 5, name: '한강공원', lat: 37.5219, lng: 126.9369, category: '자연', rating: 4.6 },
      ],
      '부산': [
        { id: 6, name: '해운대 해수욕장', lat: 35.1587, lng: 129.1604, category: '자연', rating: 4.8 },
        { id: 7, name: '감천문화마을', lat: 35.0979, lng: 129.0104, category: '문화', rating: 4.6 },
        { id: 8, name: '자갈치시장', lat: 35.0976, lng: 129.0264, category: '음식', rating: 4.4 },
        { id: 9, name: '태종대', lat: 35.0547, lng: 129.0842, category: '자연', rating: 4.7 },
        { id: 10, name: '부산타워', lat: 35.1016, lng: 129.0320, category: '관광', rating: 4.5 },
      ],
      '제주': [
        { id: 11, name: '성산일출봉', lat: 33.4584, lng: 126.9426, category: '자연', rating: 4.9 },
        { id: 12, name: '한라산', lat: 33.3617, lng: 126.5292, category: '자연', rating: 4.8 },
        { id: 13, name: '천지연폭포', lat: 33.2469, lng: 126.5603, category: '자연', rating: 4.7 },
        { id: 14, name: '카멜리아힐', lat: 33.3056, lng: 126.3011, category: '자연', rating: 4.6 },
        { id: 15, name: '우도', lat: 33.5064, lng: 126.9533, category: '자연', rating: 4.7 },
      ],
    }

    return sampleAttractions[locationName] || sampleAttractions['서울']
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🗺️ 여행 경로 생성기</h1>
        <p>원하는 지역을 입력하면 최적의 여행 경로를 추천해드립니다</p>
      </header>

      <main className="app-main">
        <LocationInput onSubmit={handleLocationSubmit} isLoading={isLoading} />

        {attractions.length > 0 && (
          <>
            <div className="content-grid">
              <div className="attractions-section">
                <h2>추천 명소 ({attractions.length}개)</h2>
                <AttractionList
                  attractions={attractions}
                  optimizedRoute={optimizedRoute}
                />
              </div>

              <div className="map-section">
                <h2>여행 경로 지도</h2>
                <RouteMap
                  location={location}
                  attractions={attractions}
                  optimizedRoute={optimizedRoute}
                />
              </div>
            </div>

            {optimizedRoute.length > 0 && (
              <div className="route-info">
                <h3>최적화된 여행 경로</h3>
                <ol className="route-list">
                  {optimizedRoute.map((attraction, index) => (
                    <li key={attraction.id} className="route-item">
                      <span className="route-number">{index + 1}</span>
                      <div className="route-details">
                        <strong>{attraction.name}</strong>
                        <span className="route-category">{attraction.category}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="app-footer">
        <p>© 2026 여행 경로 생성기. 즐거운 여행 되세요! ✈️</p>
      </footer>
    </div>
  )
}

export default App
