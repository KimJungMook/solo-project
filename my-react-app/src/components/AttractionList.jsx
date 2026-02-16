import './AttractionList.css'

function AttractionList({ attractions, optimizedRoute, onAttractionSelect }) {
  const getRouteOrder = (attractionId) => {
    const index = optimizedRoute.findIndex(a => a.id === attractionId)
    return index !== -1 ? index + 1 : null
  }

  return (
    <div className="attraction-list">
      {attractions.map((attraction) => {
        const routeOrder = getRouteOrder(attraction.id)
        return (
          <div
            key={attraction.id}
            className={`attraction-card ${routeOrder ? 'in-route' : ''}`}
            onClick={() => onAttractionSelect(attraction)} // New onClick handler
          >
            {routeOrder && (
              <div className="route-badge">{routeOrder}</div>
            )}
            <div className="attraction-content">
              <h3 className="attraction-name">{attraction.name}</h3>
              <div className="attraction-meta">
                <span className="attraction-category">{attraction.category}</span>
                <div className="attraction-rating">
                  <span className="star">⭐</span>
                  <span>{attraction.rating}</span>
                </div>
              </div>
              <div className="attraction-coords">
                <small>위도: {attraction.lat.toFixed(4)}, 경도: {attraction.lng.toFixed(4)}</small>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AttractionList
