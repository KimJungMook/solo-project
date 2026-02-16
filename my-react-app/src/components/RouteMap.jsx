import React, { useEffect } from 'react';

function RouteMap({ location, attractions, optimizedRoute, customSpots, selectedRestaurants, onAddCustomSpot }) {

  useEffect(() => {
    if (attractions.length === 0 || !window.kakao || !window.kakao.maps) {
      return;
    }

    const { kakao } = window;

    kakao.maps.load(() => {
      const mapContainer = document.getElementById('map');
      // Default center if no attractions, though the check above prevents this
      const centerCoords = attractions.length > 0 
        ? new kakao.maps.LatLng(attractions[0].lat, attractions[0].lng)
        : new kakao.maps.LatLng(37.566826, 126.9786567);

      const mapOption = {
        center: centerCoords,
        level: 7,
      };

      const map = new kakao.maps.Map(mapContainer, mapOption);

      // 지도 크기 재조정 및 중심 이동
      // map.relayout(); // Not strictly necessary on init, but good if container resizes
      
      // Add click listener to the map
      kakao.maps.event.addListener(map, 'click', function (mouseEvent) {
        const latlng = mouseEvent.latLng;
        // eslint-disable-next-line no-alert
        const name = prompt('새로운 장소의 이름을 입력해주세요:');
        if (name) {
          onAddCustomSpot({
            id: `custom-${new Date().getTime()}`,
            name,
            lat: latlng.getLat(),
            lng: latlng.getLng(),
            category: '사용자 추가', 
            description: '지도에서 직접 선택한 장소입니다.'
          });
        }
      });

      // 마커와 인포윈도우 (추천 명소)
      let allMarkers = attractions.map(attraction => {
        const markerPosition = new kakao.maps.LatLng(attraction.lat, attraction.lng);
        const marker = new kakao.maps.Marker({
          position: markerPosition,
          title: attraction.name
        });

        // Use custom overlay or infowindow
        const iwContent = `<div style="padding:5px; color:black;">${attraction.name}</div>`;
        const infowindow = new kakao.maps.InfoWindow({
          content: iwContent
        });

        kakao.maps.event.addListener(marker, 'mouseover', function () {
          infowindow.open(map, marker);
        });

        kakao.maps.event.addListener(marker, 'mouseout', function () {
          infowindow.close();
        });

        marker.setMap(map);
        return marker;
      });

      // 커스텀 마커
      const customMarkers = customSpots.map(spot => {
        const markerPosition = new kakao.maps.LatLng(spot.lat, spot.lng);
        // Use a different image or default marker
        const marker = new kakao.maps.Marker({
          position: markerPosition,
          title: spot.name,
          image: new kakao.maps.MarkerImage(
            'https://t1.daumcdn.net/localimg/localimages/07/mapapidoc/marker_red.png',
            new kakao.maps.Size(64, 69),
            { offset: new kakao.maps.Point(27, 69) }
          )
        });
        
        // Add info window for custom spots too
        const iwContent = `<div style="padding:5px; color:blue;">${spot.name}</div>`;
        const infowindow = new kakao.maps.InfoWindow({
          content: iwContent
        });

        kakao.maps.event.addListener(marker, 'mouseover', function () {
            infowindow.open(map, marker);
        });

        kakao.maps.event.addListener(marker, 'mouseout', function () {
            infowindow.close();
        });

        marker.setMap(map);
        return marker;
      });

      // 맛집 마커 (추가)
      const restaurantMarkers = (selectedRestaurants || []).map(spot => {
        const markerPosition = new kakao.maps.LatLng(spot.lat, spot.lng);
        const marker = new kakao.maps.Marker({
          position: markerPosition,
          title: spot.name,
           // Use a different marker image if available, or just title distinction
           // Let's use a yellow marker for restaurants if standard is blue and custom is red
           // Kakao doesn't have a standard "yellow" URL easily without CDN, but we can reuse red or standard.
           // Let's use standard but maybe add a distinct info window.
        });
        
        const iwContent = `<div style="padding:5px; color:green;">(맛집) ${spot.name}</div>`;
        const infowindow = new kakao.maps.InfoWindow({
          content: iwContent
        });

        kakao.maps.event.addListener(marker, 'mouseover', function () {
            infowindow.open(map, marker);
        });

        kakao.maps.event.addListener(marker, 'mouseout', function () {
            infowindow.close();
        });

        marker.setMap(map);
        return marker;
      });

      const totalMarkers = [...allMarkers, ...customMarkers, ...restaurantMarkers];

      // 경로 Polyline
      if (optimizedRoute.length > 0) {
        const linePath = optimizedRoute.map(attraction => {
          return new kakao.maps.LatLng(attraction.lat, attraction.lng);
        });

        const polyline = new kakao.maps.Polyline({
          path: linePath,
          strokeWeight: 4,
          strokeColor: '#e1a6b0',
          strokeOpacity: 0.8,
          strokeStyle: 'solid'
        });

        polyline.setMap(map);
      }

      // 지도를 모든 마커가 보이도록 조정
      if (totalMarkers.length > 0) {
        const bounds = new kakao.maps.LatLngBounds();
        // Check if getPosition is available (it should be for Marker)
        totalMarkers.forEach(marker => bounds.extend(marker.getPosition()));
        map.setBounds(bounds);
      }
    });

  }, [location, attractions, optimizedRoute, customSpots, selectedRestaurants, onAddCustomSpot]);

  return (
    <div id="map" style={{ width: '100%', height: '100%' }}></div>
  );
}

export default RouteMap;
