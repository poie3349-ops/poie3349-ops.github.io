/**
 * 내토지 공인중개사 사무소 — 사이트 기본 정보 및 샘플 매물 데이터
 * 명함 및 실제 사무소 정보를 반영했습니다. 아래 값만 수정하시면 홈페이지 전체가 자동으로 갱신됩니다.
 */
window.SITE_CONFIG = {
  officeName: "내토지 공인중개사 사무소",
  shortName: "내토지",
  representative: "이종미",
  representativeTitle: "대표 공인중개사 이종미",
  specialty: "공장 매매·임대 · 공장용지 · 토지",
  // 명함 기준 실제 연락처 및 주소
  mobile: "010-4495-8008",
  mobileHref: "tel:010-4495-8008",
  phone: "031-355-1125",
  phoneHref: "tel:031-355-1125",
  fax: "031-355-1808",
  email: "weed72@naver.com",
  emailHref: "mailto:weed72@naver.com",
  address: "경기도 화성시 만세구 남양읍 신남로 53, 1층 4호",
  jibunAddress: "경기도 화성시 만세구 남양읍 남양리 963-6, 1층 4호",
  website: "www.내토지.com",
  hours: "오전 10:00 ~ 오후 6:00 마감",
  businessNumber: "673-22-01338",
  registrationNumber: "41590-2022-00106",
  naverMapUrl: "https://map.naver.com/p/search/%EA%B2%BD%EA%B8%B0%EB%8F%84%20%ED%99%94%EC%84%B1%EC%8B%9C%20%EB%82%A8%EC%96%91%EC%9D%8D%20%EC%8B%A0%EB%82%A8%EB%A1%9C%2053",
  kakaoMapUrl: "https://map.kakao.com/?q=%EA%B2%BD%EA%B8%B0%EB%8F%84%20%ED%99%94%EC%84%B1%EC%8B%9C%20%EB%82%A8%EC%96%91%EC%9D%8D%20%EC%8B%A0%EB%82%A8%EB%A1%9C%2053",
};

/**
 * 실제 사무소 사진 갤러리
 */
window.OFFICE_PHOTOS = [
  {
    src: "images/office-building.jpg",
    title: "사무소 건물 전경 · 넓은 주차 공간",
    desc: "어울림 건물 1층 4호 (전면 주차 편리)",
    orientation: "landscape",
  },
  {
    src: "images/office-sign.jpg",
    title: "내토지 공인중개사 사무소 정면",
    desc: "화성시 만세구 남양읍 신남로 53 · 031-355-1125",
    orientation: "landscape",
  },
  {
    src: "images/office-meeting.jpg",
    title: "고객 상담 테이블",
    desc: "자격증 · 등록 현황 및 쾌적한 미팅 공간",
    orientation: "portrait",
  },
  {
    src: "images/office-desk.jpg",
    title: "실무 상담 공간",
    desc: "권리 분석 및 계약 서류 검토 공간",
    orientation: "portrait",
  },
  {
    src: "images/office-interior-map.jpg",
    title: "화성 지역 대형 지도 구비",
    desc: "입지·도로·산업단지 위치 즉석 확인",
    orientation: "portrait",
  },
];

/**
 * 추천 매물 (실매물 우선 노출 + 구성 확인용 샘플 매물)
 * category 값: "공장·창고" | "토지" | "전원·대지"
 */
window.SAMPLE_LISTINGS = [
  {
    id: "mado-494-5",
    isReal: true,
    badgeLabel: "실매물 · 신축급",
    category: "공장·창고",
    typeLabel: "공장 임대 · 매매",
    title: "마도IC 인근 2025년 신축급 공장 (전력 290kW · 기숙사·식당 완비)",
    location: "화성시 만세구 마도면 쌍송리 494-5",
    price: "임대 1억 / 700만 · 매매 25억",
    area: "토지 512.43평 / 연면적 266.98평",
    zoning: "계획관리(산업관리)",
    road: "6m 이상 (대형차 가능)",
    direction: "마도IC 인근",
    specLabels: ["토지/연면적", "용도지역", "도로 조건", "인근 IC"],
    image: "images/mado-494-5-exterior.jpg",
    photos: [
      { src: "images/mado-494-5-exterior.jpg", label: "외부 전경 · 대형 마당" },
      { src: "images/mado-494-5-factory1.jpg", label: "1층 공장 내부 (1층 층고 6m)" },
      { src: "images/mado-494-5-office.jpg", label: "2층 사무실 · 회의실" },
      { src: "images/mado-494-5-factory2.jpg", label: "보조 작업동 · 가설 60평" },
    ],
    extraSpecs: [
      ["지목 / 주용도", "공장용지 / 공장 (총 3층)"],
      ["건축면적 / 가설", "137.39평 / 가설 60평 별도"],
      ["전기 / 호이스트", "290 kW / 없음"],
      ["1층 층고 / 출입문", "6m / 높이 4.5m × 넓이 4.5m"],
      ["층별 구성", "1층 공장 137평 · 2층 사무실 33.5평 · 식당 31.6평 · 3층 기숙사 65평"],
      ["사용승인일", "2025-09-05 (신축급)"],
    ],
    adUrl: "ad-mado-494-5.html",
    summary:
      "2025년 9월 승인된 신축급 공장입니다. 6m 이상 도로에 접해 대형차량 진출입이 원활하며, 290kW 대용량 전력과 1층 층고 6m, 4.5m×4.5m 대형 출입문을 갖췄습니다. 2층 사무실(33.5평)·식당(31.6평)과 3층 기숙사(65평), 가설건축물(60평)까지 완비되어 즉시 가동에 유리합니다.",
  },
  {
    id: "namyang-1322-1",
    isReal: true,
    badgeLabel: "실매물 · 신축급",
    category: "공장·창고",
    typeLabel: "공장 임대 (분할)",
    title: "화성IC 인근 층고 8m 신축급 공장 임대 (600평 중 300평)",
    location: "화성시 만세구 남양읍 신남리 1322-1",
    price: "임대 7,500만 / 750만",
    area: "토지 2,155평(공동) / 임대 300평",
    zoning: "계획관리(산업관리)",
    road: "모든 차량 가능",
    direction: "화성IC",
    specLabels: ["토지/임대", "용도지역", "차량 진입", "인근 IC"],
    image: "images/namyang-1322-1-aerial1.jpg",
    photos: [
      { src: "images/namyang-1322-1-aerial1.jpg", label: "항공 전경 · 공동마당" },
      { src: "images/namyang-1322-1-interior.jpg", label: "공장 내부 (층고 8m)" },
      { src: "images/namyang-1322-1-facade.jpg", label: "정면 외관 · 출입문" },
      { src: "images/namyang-1322-1-aerial2.jpg", label: "단지 전경 · 주변 여건" },
    ],
    extraSpecs: [
      ["지목 / 주용도", "공장용지 / 공장 (3층 + 옥탑)"],
      ["연면적 / 건축면적", "1,857평 / 600평 (300평 임대)"],
      ["전기 / 호이스트", "쓰는 대로 (100kW 가능) / 없음 (협의 가능)"],
      ["층고 / 출입문", "8m / 높이 5m × 넓이 4m"],
      ["특징", "300평씩 나누어 있음 · 신축급 · 공동마당"],
      ["사용승인일", "2024년 6월"],
    ],
    adUrl: "ad-namyang-1322-1.html",
    summary:
      "2024년 6월 승인된 신축급 공장으로, 600평 중 300평씩 분할되어 즉시 활용하기 좋습니다. 8m 고층고와 5m×4m 대형 출입문, 2,155평 공동마당을 갖춰 모든 차량 진입이 가능하며, 전력 100kW와 호이스트(협의 가능) 여건도 우수합니다.",
  },
  {
    id: "bukyang-587",
    isReal: true,
    badgeLabel: "실매물 · 주기장",
    category: "토지",
    typeLabel: "주기장 매매 (근생 건물 포함)",
    title: "북양일반산업단지 인근 주기장 매매 (대 317평 · 근생 30평 포함)",
    location: "화성시 만세구 남양읍 북양리 587-4, 587-7, 587-5 (도로)",
    price: "매매 9억 5,000만원",
    area: "토지 317평 / 연면적 30평",
    zoning: "계획관리지역 (대)",
    road: "6m (대형차 가능)",
    direction: "화성IC",
    specLabels: ["토지/건물", "용도/지목", "도로 조건", "인근 IC"],
    image: "images/bukyang-587-aerial.jpg",
    extraSpecs: [
      ["인근지역", "북양일반산업단지"],
      ["주용도 / 층수", "제1종근린생활시설(소매점) / 2층"],
      ["건축면적 / 높이", "약 20평(2층 10평) / 높이 6m"],
      ["전기 / 호이스트", "10kW / 없음"],
      ["건폐율 / 용적률", "6.27% / 9.7%"],
      ["사용승인일", "2020년 11월 21일"],
    ],
    adUrl: "ad-bukyang-587.html",
    summary:
      "북양일반산업단지와 화성IC 인근에 위치한 지목 「대」 317평 주기장 매매 물건입니다. 6m 도로에 접해 대형차량 진출입이 가능하며, 2020년 준공된 제1종근린생활시설(소매점, 연면적 30평)이 포함되어 있습니다. 건폐율 6.27%·용적률 9.7%로 마당 활용도가 높습니다.",
  },
  {
    id: "sample-1",
    category: "토지",
    typeLabel: "대지 · 전원주택 부지",
    title: "남향 완경사 전원주택 부지 (도로 접면)",
    location: "화성시 남양읍 일대 (샘플)",
    price: "가격 협의 (샘플)",
    area: "약 495㎡ (150평)",
    zoning: "계획관리지역",
    road: "6m 포장도로 접",
    direction: "남향",
    image: "images/listing-1.jpg",
    summary:
      "탁 트인 조망과 넉넉한 일조량을 갖춘 샘플 토지 매물입니다. 기반시설(전기·상하수도) 및 인허가 가능 여부는 현장 답사를 통해 정확히 안내해 드립니다.",
  },
  {
    id: "sample-2",
    category: "공장·창고",
    typeLabel: "공장 · 창고 · 근생 부지",
    title: "2차선 도로변 공장 · 근린생활시설 가능 토지",
    location: "화성시 남양읍 신남로 인근 (샘플)",
    price: "가격 협의 (샘플)",
    area: "약 990㎡ (300평)",
    zoning: "계획관리 / 자연녹지",
    road: "2차선 도로 접",
    direction: "동남향",
    image: "images/listing-2.jpg",
    summary:
      "화물 차량 진출입과 가시성이 우수한 도로변 샘플 부지입니다. 공장·창고·근린생활시설 등 용도에 맞춘 개발 타당성과 권리 관계를 꼼꼼히 검토해 드립니다.",
  },
  {
    id: "sample-3",
    category: "전원·대지",
    typeLabel: "전원주택 · 토지 포함",
    title: "넓은 마당을 품은 모던 전원주택 매매",
    location: "화성시 인근 조용한 주택단지 (샘플)",
    price: "가격 협의 (샘플)",
    area: "대지 560㎡ / 건물 125㎡",
    zoning: "계획관리지역",
    road: "6m 단지 도로",
    direction: "남서향",
    image: "images/listing-3.jpg",
    summary:
      "자연과 어우러진 여유로운 마당이 돋보이는 샘플 전원주택입니다. 실제 거주 목적은 물론 주말주택·세컨하우스로도 검토하실 수 있습니다.",
  },
];
