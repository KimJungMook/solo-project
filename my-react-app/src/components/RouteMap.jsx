import { useEffect, useRef } from 'react'
import './RouteMap.css'

function RouteMap({ location, attractions, optimizedRoute }) {
  const mapRef = useRef(null)

  useEffect(() => {
    if (attractions.length === 0) return

    // Kakao Map API를 사용하려면 API 키가 필요합니다
    // 여기서는 지도 영역만 표시하고, 실제 지도는 API 키 설정 후 활성화됩니다

    const script = document.createElement('script')
    script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=YOUR_KAKAO_MAP_API_KEY&autoload=false`
    script.async = true

    script.onload = () => {
      if (window.kakao && window.kakao.maps) {
        window.kakao.maps.load(() => {
          const center = new window.kakao.maps.LatLng(
            attractions[0].lat,
            attractions[0].lng
          )

          const options = {
            center: center,
            level: 7
          }

          const map = new window.kakao.maps.Map(mapRef.current, options)

          // 마커 생성
          attractions.forEach((attraction, index) => {
            const position = new window.kakao.maps.LatLng(attraction.lat, attraction.lng)
            const marker = new window.kakao.maps.Marker({ position })
            marker.setMap(map)

            // 인포윈도우
            const infoWindow = new window.kakao.maps.InfoWindow({
              content: `<div style="padding:5px;font-size:12px;">${index + 1}. ${attraction.name}</div>`
            })

            window.kakao.maps.event.addListener(marker, 'click', () => {
              infoWindow.open(map, marker)
            })
          })

          // 경로가 있으면 폴리라인 그리기
          if (optimizedRoute.length > 1) {
            const path = optimizedRoute.map(a =>
              new window.kakao.maps.LatLng(a.lat, a.lng)
            )

            const polyline = new window.kakao.maps.Polyline({
              path: path,
              strokeWeight: 5,
              strokeColor: '#FF6B6B',
              strokeOpacity: 0.7,
              strokeStyle: 'solid'
            })

            polyline.setMap(map)

            // 모든 마커가 보이도록 지도 범위 조정
            const bounds = new window.kakao.maps.LatLngBounds()
            path.forEach(position => bounds.extend(position))
            map.setBounds(bounds)
          }
        })
      }
    }

    // API 키가 없으면 지도 영역만 표시
    if (!document.querySelector('script[src*="kakao"]')) {
      document.head.appendChild(script)
    }
  }, [attractions, optimizedRoute])

  if (attractions.length === 0) {
    return (
      <div className="map-container">
        <div className="map-placeholder">
          <p>📍 지도가 여기에 표시됩니다</p>
          <p className="map-note">
            Kakao Map API 키를 설정하면 실제 지도가 표시됩니다.
            <br />
            src/components/RouteMap.jsx 파일에서 API 키를 설정하세요.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="map-container">
      <div ref={mapRef} className="kakao-map" />
      <div className="map-info">
        <p>📍 {location} 지역의 {attractions.length}개 명소</p>
        {optimizedRoute.length > 0 && (
          <p>🛣️ 최적화된 경로로 {optimizedRoute.length}개 장소 연결</p>
        )}
      </div>
    </div>
  )
}

export default RouteMap
