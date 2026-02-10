# 🗺️ 여행 경로 생성기

사용자가 원하는 지역을 입력하면 해당 지역의 명소를 추천하고 최적의 여행 경로를 생성해주는 반응형 웹 애플리케이션입니다.

## ✨ 주요 기능

- 📍 **위치 입력**: 여행하고 싶은 지역을 입력하거나 빠른 선택 버튼 사용
- 🎯 **명소 추천**: 선택한 지역의 인기 명소 자동 추천
- 🛣️ **경로 최적화**: 가장 가까운 이웃 알고리즘을 사용한 최적 여행 경로 생성
- 🗺️ **지도 표시**: Kakao Map API를 통한 인터랙티브 지도 (API 키 설정 필요)
- 📱 **반응형 디자인**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화된 UI

## 🚀 시작하기

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` (또는 표시된 포트)로 접속하세요.

### 빌드

```bash
npm run build
```

## 🗺️ Kakao Map API 설정 (선택사항)

실제 지도를 표시하려면 Kakao Map API 키가 필요합니다.

1. [Kakao Developers](https://developers.kakao.com/)에서 애플리케이션을 등록하고 JavaScript 키를 발급받으세요.

2. `src/components/RouteMap.jsx` 파일을 열고 다음 줄을 찾으세요:
   ```javascript
   script.src = `//dapi.kakao.com/v2/maps/sdk.js?appkey=YOUR_KAKAO_MAP_API_KEY&autoload=false`
   ```

3. `YOUR_KAKAO_MAP_API_KEY`를 발급받은 JavaScript 키로 교체하세요.

API 키를 설정하지 않아도 명소 목록과 경로 정보는 정상적으로 표시됩니다.

## 📁 프로젝트 구조

```
my-react-app/
├── src/
│   ├── components/
│   │   ├── LocationInput.jsx      # 위치 입력 컴포넌트
│   │   ├── AttractionList.jsx      # 명소 목록 컴포넌트
│   │   └── RouteMap.jsx            # 지도 표시 컴포넌트
│   ├── utils/
│   │   └── routeOptimizer.js      # 경로 최적화 알고리즘
│   ├── App.jsx                    # 메인 앱 컴포넌트
│   ├── App.css                    # 앱 스타일
│   ├── index.css                  # 전역 스타일
│   └── main.jsx                   # 진입점
└── package.json
```

## 🎨 사용된 기술

- **React 19** - UI 라이브러리
- **Vite** - 빌드 도구
- **Kakao Map API** - 지도 서비스 (선택사항)
- **CSS3** - 반응형 디자인 및 그라데이션 효과

## 🔧 경로 최적화 알고리즘

가장 가까운 이웃(Nearest Neighbor) 알고리즘을 사용하여 여행 경로를 최적화합니다:

1. 평점이 가장 높은 명소를 시작점으로 선택
2. 현재 위치에서 가장 가까운 다음 명소를 순차적으로 선택
3. 모든 명소를 방문할 때까지 반복

## 📝 지원 지역

현재 다음 지역의 샘플 데이터가 포함되어 있습니다:
- 서울
- 부산
- 제주

실제 프로덕션 환경에서는 외부 API를 연동하여 더 많은 지역과 실시간 데이터를 제공할 수 있습니다.

## 📱 반응형 디자인

- **데스크톱** (968px 이상): 2열 그리드 레이아웃
- **태블릿** (640px - 968px): 1열 레이아웃
- **모바일** (640px 이하): 최적화된 모바일 UI

## 🎯 향후 개선 사항

- [ ] 실제 명소 API 연동 (Google Places, Kakao Local API 등)
- [ ] 사용자 위치 기반 자동 감지
- [ ] 경로 저장 및 공유 기능
- [ ] 예상 소요 시간 계산
- [ ] 교통수단별 경로 추천
- [ ] 다크 모드 지원

## 📄 라이선스

MIT License

---

즐거운 여행 되세요! ✈️
