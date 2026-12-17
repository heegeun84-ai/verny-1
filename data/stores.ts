// 오프라인 입점 매장 — /stockists 지도·목록 공통 데이터.
// CLAUDE.md 규칙: 오프라인 입점처 상호는 별표로 마스킹해 노출한다(name).
// 좌표(lat/lng)는 지도 핀 표시용 근사값. 길찾기는 주소 검색 링크로 연결한다.
// 매장 추가 시: 아래 배열에 한 항목 추가 + 진열 사진을 public/lib/stockists/ 에 넣는다.

export type Store = {
  id: string;
  name: string;        // 사이트 노출용 상호(마스킹)
  branch?: string;     // 지점명
  type: string;        // 업종 한 줄
  region: string;      // 짧은 지역 라벨
  address: string;     // 도로명 주소
  addressNote?: string;
  near?: string;       // 가까운 역 등
  lat: number;
  lng: number;
  desc: string;        // 매장 소개 2~3문장
  lineup: string[];    // 진열 구성
  photos: { src: string; alt: string }[]; // 비어 있으면 '사진 준비 중' 표시
  since?: string;
};

export const STORES: Store[] = [
  {
    id: "bucheon",
    name: "포*가먼트",
    branch: "부천점",
    type: "맞춤정장 · 예복",
    region: "경기 부천",
    address: "경기 부천시 원미구 길주로 315",
    addressNote: "뉴월드타운",
    near: "7호선 신중동역 도보 1분",
    lat: 37.5047,
    lng: 126.7752,
    desc: "수트를 맞추는 자리에서 양말까지 함께 고를 수 있도록, 피팅 공간 옆 진열대에 VERNY를 두었습니다. 예복·비즈니스 수트 상담 시 바지 기장에 맞춘 컬러를 바로 매칭해 볼 수 있습니다.",
    lineup: ["단품 4색", "3족 기프트 세트", "전용 쇼핑백"],
    photos: [{ src: "/lib/studio/stockist-bucheon.webp", alt: "맞춤정장 매장 진열대 — VERNY 단품 4색과 기프트 세트" }],
  },
  {
    id: "sinsa",
    name: "카페 더*",
    type: "세컨핸즈 · 카페",
    region: "서울 신사",
    address: "서울 서초구 강남대로95길 12",
    addressNote: "1층",
    near: "3호선·신분당선 신사역 인근",
    lat: 37.5177,
    lng: 127.0196,
    desc: "구두·빈티지 웨어를 큐레이션하는 신사동 세컨핸즈 숍 겸 카페입니다. 클래식 슈즈 옆에서 VERNY 장목 양말을 직접 보고 고를 수 있습니다.",
    lineup: ["단품 4색", "3족 기프트 세트"],
    photos: [],
  },
];

export const naverMapUrl = (s: Store) => `https://map.naver.com/p/search/${encodeURIComponent(s.address)}`;
export const kakaoMapUrl = (s: Store) => `https://map.kakao.com/?q=${encodeURIComponent(s.address)}`;
