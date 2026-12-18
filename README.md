# 공원 지도 (park-map)

수도권 공원의 시설과 주변 맛집을 보여 주는 휴대폰용 웹 앱(PWA)입니다. 지금은 고양시 일산서구 근린공원 24곳이 들어 있어요.

지역 추가: `regions/` 폴더에 지역 파일을 만들고 index.html에서 불러오면 됩니다.

- 카카오맵 위성/일반 지도 위에 공원을 나무 핀으로 표시
- 공원별 시설(놀이터, 화장실, 분수대, 음수대, 야외무대, 주차장)
- 공원 반경 800m 안의 음식점·카페를 카카오 장소 검색으로 바로 보여 줌
- 즐겨찾기와 내 맛집 메모 (기기에 저장)
- 홈 화면에 추가하면 앱처럼 실행

## 설정

1. developers.kakao.com 에서 앱을 만들고 **JavaScript 키**를 받습니다.
2. 앱 설정 > 플랫폼 > Web 에 `https://dwho0303.github.io` 를 등록합니다.
3. 카카오맵 사용 설정을 켭니다 (앱 설정 > 카카오맵 > 사용 설정 ON).
4. `config.js` 의 `KAKAO_KEY` 에 키를 넣습니다.

키가 없으면 그림 지도로 동작합니다.

## 데이터

공원 시설: [고양시청 근린공원현황](https://www.goyang.go.kr/www/www03/www03_9/www03_9_3.jsp).
동 경계: [southkorea/southkorea-maps](https://github.com/southkorea/southkorea-maps) (통계청 2013).

## 김포 공원 지도

`gimpo/` 폴더에 따로 있는 앱입니다 (https://dwho0303.github.io/park-map/gimpo/). 공원 46곳과 시설은 [김포i 공원 나들이](https://www.gimpoi.com/park/)를 바탕으로 정리했습니다.

## 서울 공원 지도

`seoul/` 폴더 (https://dwho0303.github.io/park-map/seoul/). 서울시 열린데이터광장 "서울시 주요 공원현황" 131곳(좌표·사진·소개·시설·오시는 길 포함)과 한강공원 11곳.
