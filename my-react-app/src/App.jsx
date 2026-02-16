import { useState, useEffect, useMemo } from 'react'
import './App.css'
import LocationInput from './components/LocationInput'
import AttractionList from './components/AttractionList'
import RouteMap from './components/RouteMap'
import AttractionSummary from './components/AttractionSummary'
import RouteOptimizer from './utils/routeOptimizer'
import { sampleAttractions } from './utils/attractions'
import { stationToDistrict } from './utils/stationToDistrict'

function App() {
  const [location, setLocation] = useState('')
  const [attractions, setAttractions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [infoMessage, setInfoMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedAttraction, setSelectedAttraction] = useState(null)
  const [customSpots, setCustomSpots] = useState([]);
  const [selectedRestaurants, setSelectedRestaurants] = useState([]);
  const [nearbyRestaurants, setNearbyRestaurants] = useState([]);
  const [mapScriptLoaded, setMapScriptLoaded] = useState(false);

  useEffect(() => {
    const script = document.createElement('script');
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=${import.meta.env.VITE_KAKAO_API}&autoload=false&libraries=services`;
    script.async = true;
    script.onload = () => setMapScriptLoaded(true);
    document.head.appendChild(script);
  }, []);

  const optimizedRoute = useMemo(() => {
    const allSpots = [...attractions, ...customSpots, ...selectedRestaurants];
    if (allSpots.length > 0) {
      return RouteOptimizer.optimizeRoute(allSpots);
    }
    return [];
  }, [attractions, customSpots, selectedRestaurants]);

  // Helper function to resolve partial district names
  const resolveDistrictName = (inputName) => {
    // Check for station name match first
    if (stationToDistrict[inputName]) {
      return stationToDistrict[inputName];
    }

    // Check for station name match with "역" appended
    if (stationToDistrict[inputName + '역']) {
      return stationToDistrict[inputName + '역'];
    }

    // Exact match first
    if (sampleAttractions[inputName]) {
      return inputName;
    }

    // Attempt to add '구' suffix if missing
    if (!inputName.endsWith('구')) {
      const withSuffix = inputName + '구';
      if (sampleAttractions[withSuffix]) {
        return withSuffix;
      }
    }

    // Check for partial matches
    const matchingDistricts = Object.keys(sampleAttractions).filter(district =>
      district.includes(inputName)
    );

    if (matchingDistricts.length === 1) {
      return matchingDistricts[0];
    }

    return null; // No unique match
  };

  const handleLocationSubmit = async (locationName) => {
    setIsLoading(true)
    setInfoMessage('')
    setErrorMessage('')
    setAttractions([])
    setSelectedAttraction(null)
    setCustomSpots([]) // Reset custom spots on new location search
    setSelectedRestaurants([]) // Reset selected restaurants
    setNearbyRestaurants([]) // Reset search results
    setLocation(locationName)

    let locationToSearch = resolveDistrictName(locationName);

    if (locationToSearch) {
      const recommendedAttractions = getRecommendedAttractions(locationToSearch)
      setAttractions(recommendedAttractions)

    } else {
      setErrorMessage(`'${locationName}'에 대한 데이트 스팟 정보를 찾을 수 없어요. 서울의 구 이름을 정확히 입력해주세요.`);
    }

    setIsLoading(false)
  }

  const getRecommendedAttractions = (locationName) => {
    return sampleAttractions[locationName] || null
  }

  const handleAttractionSelect = (attraction) => {
    setSelectedAttraction(attraction);
  };

  const handleCloseSummary = () => {
    setSelectedAttraction(null);
  };

  const handleAddCustomSpot = (spot) => { // New function to add custom spots
    setCustomSpots(prevSpots => [...prevSpots, spot]);
  };

  const handleSearchRestaurants = () => {
    if (!mapScriptLoaded || !window.kakao || attractions.length === 0) return;

    const places = new window.kakao.maps.services.Places();
    const center = attractions[0]; // Use the first attraction as center proxy

    const callback = (result, status) => {
      if (status === window.kakao.maps.services.Status.OK) {
        const restaurants = result.map(place => ({
          id: `r-${place.id}`,
          name: place.place_name,
          lat: parseFloat(place.y),
          lng: parseFloat(place.x),
          category: place.category_group_name || '음식점',
          description: place.road_address_name || place.address_name,
          url: place.place_url
        }));
        setNearbyRestaurants(restaurants);
        setInfoMessage(`주변 맛집 ${restaurants.length}곳을 찾았습니다.`);
      } else {
        setErrorMessage('맛집 정보를 가져오는데 실패했습니다.');
      }
    };

    // Search for restaurants around the first attraction
    places.keywordSearch(location + ' 맛집', callback, {
      location: new window.kakao.maps.LatLng(center.lat, center.lng),
      radius: 2000 // 2km radius
    });
  };

  const handleAddRestaurantToRoute = (restaurant) => {
    setSelectedRestaurants(prev => [...prev, restaurant]);
    setNearbyRestaurants(prev => prev.filter(r => r.id !== restaurant.id)); // Remove from list
    setInfoMessage(`'${restaurant.name}'을(를) 코스에 추가했습니다.`);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>오늘 뭐하지? 서울 데이트 코스 추천</h1>
        <p>가고 싶은 곳을 알려주시면, 완벽한 데이트 코스를 짜드려요.</p>
      </header>

      <main className="app-main">
        <LocationInput onSubmit={handleLocationSubmit} isLoading={isLoading} />

        {infoMessage && <p className="info-message">{infoMessage}</p>}
        {errorMessage && <p className="error-message">{errorMessage}</p>}

        {(attractions.length > 0 || customSpots.length > 0 || selectedRestaurants.length > 0) && (
          <>
            <div className="content-grid">
              <div className="attractions-section">
                
                {attractions.length > 0 && (
                  <>
                    <h2>추천 데이트 스팟</h2>
                    <AttractionList
                      attractions={attractions}
                      optimizedRoute={optimizedRoute}
                      onAttractionSelect={handleAttractionSelect}
                    />
                  </>
                )}

                {customSpots.length > 0 && (
                  <>
                    <h2 style={{ marginTop: '2rem' }}>나만의 스팟</h2>
                    <AttractionList
                      attractions={customSpots}
                      optimizedRoute={optimizedRoute}
                      onAttractionSelect={handleAttractionSelect}
                    />
                  </>
                )}

                {selectedRestaurants.length > 0 && (
                  <>
                    <h2 style={{ marginTop: '2rem' }}>선택한 맛집</h2>
                    <AttractionList
                      attractions={selectedRestaurants}
                      optimizedRoute={optimizedRoute}
                      onAttractionSelect={handleAttractionSelect}
                    />
                  </>
                )}
                
                <div className="restaurant-search-section">
                  <button onClick={handleSearchRestaurants} className="search-restaurants-btn">
                    🍽️ 주변 맛집 찾기
                  </button>
                  
                  {nearbyRestaurants.length > 0 && (
                    <div className="nearby-restaurants-list">
                      <h3>주변 맛집 리스트</h3>
                      <ul>
                        {nearbyRestaurants.map(restaurant => (
                          <li key={restaurant.id} className="restaurant-item">
                            <div className="restaurant-info">
                              <strong>{restaurant.name}</strong>
                              <span>{restaurant.category}</span>
                            </div>
                            <button onClick={() => handleAddRestaurantToRoute(restaurant)} className="add-to-route-btn">
                              추가
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="map-section">
                <h2>데이트 코스 지도</h2>
                {mapScriptLoaded ? (
                  <div className="kakao-map-container"> {/* Apply new class here */}
                    <RouteMap
                      location={location}
                      attractions={attractions}
                      customSpots={customSpots}
                      selectedRestaurants={selectedRestaurants}
                      optimizedRoute={optimizedRoute}
                      onAddCustomSpot={handleAddCustomSpot}
                    />
                  </div>
                ) : (
                  <div>지도를 불러오는 중입니다...</div>
                )}
              </div>
            </div>

            {optimizedRoute.length > 0 && (
              <div className="route-info">
                <h3>오늘의 데이트 코스</h3>
                <ol className="route-list">
                  {optimizedRoute.map((attraction, index) => (
                    <li key={attraction.id} className="route-item">
                      <span className="route-number">{index + 1}</span>
                      <div className="route-details">
                        <strong>{attraction.name}</strong>
                        {attraction.category && <span className="route-category">{attraction.category}</span>}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
      </main>

      {selectedAttraction && (
        <AttractionSummary
          attraction={selectedAttraction}
          onClose={handleCloseSummary}
        />
      )}

      <footer className="app-footer">
        <p>사랑하는 사람과 함께, 잊지 못할 하루를 만들어보세요. 💖</p>
      </footer>
    </div>
  )
}

export default App
