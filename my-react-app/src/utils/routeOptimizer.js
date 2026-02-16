// 경로 최적화 유틸리티 (가장 가까운 이웃 알고리즘 사용)

class RouteOptimizer {
  // 두 지점 간의 거리 계산 (하버사인 공식)
  static calculateDistance(lat1, lng1, lat2, lng2) {
    const R = 6371 // 지구 반지름 (km)
    const dLat = this.toRad(lat2 - lat1)
    const dLng = this.toRad(lng2 - lng1)

    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) * Math.cos(this.toRad(lat2)) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2)

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
    return R * c
  }

  static toRad(degrees) {
    return degrees * (Math.PI / 180)
  }

  // 가장 가까운 이웃 알고리즘으로 경로 최적화
  static optimizeRoute(attractions) {
    if (attractions.length === 0) return []
    if (attractions.length === 1) return attractions

    const route = []
    const unvisited = [...attractions]

    // 시작점 선택: 평점이 있는 명소 중 가장 높은 평점을 가진 명소 또는 첫번째 명소
    let ratedAttractions = unvisited.filter(a => a.rating);
    let current;

    if (ratedAttractions.length > 0) {
      current = ratedAttractions.reduce((best, current) =>
        current.rating > best.rating ? current : best
      );
    } else {
      current = unvisited[0];
    }

    route.push(current)
    unvisited.splice(unvisited.indexOf(current), 1)

    // 가장 가까운 다음 장소를 계속 선택
    while (unvisited.length > 0) {
      let nearest = unvisited[0]
      let minDistance = this.calculateDistance(
        current.lat, current.lng,
        nearest.lat, nearest.lng
      )

      for (let i = 1; i < unvisited.length; i++) {
        const distance = this.calculateDistance(
          current.lat, current.lng,
          unvisited[i].lat, unvisited[i].lng
        )

        if (distance < minDistance) {
          minDistance = distance
          nearest = unvisited[i]
        }
      }

      route.push(nearest)
      unvisited.splice(unvisited.indexOf(nearest), 1)
      current = nearest
    }

    return route
  }

  // 총 거리 계산
  static calculateTotalDistance(route) {
    if (route.length < 2) return 0

    let totalDistance = 0
    for (let i = 0; i < route.length - 1; i++) {
      totalDistance += this.calculateDistance(
        route[i].lat, route[i].lng,
        route[i + 1].lat, route[i + 1].lng
      )
    }

    return totalDistance.toFixed(2)
  }
}

export default RouteOptimizer
