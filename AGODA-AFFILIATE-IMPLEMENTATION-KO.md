# Agoda 우선 제휴 연동 설계 및 운영 메모
기준일: 2026-12-03
사이트: https://aege87-commits.github.io/indonesia-travel/

## 목표
한국인 대상 인도네시아 여행 정보 사이트의 호텔 콘텐츠를 Agoda 제휴 심사와 추후 예약 전환에 적합하도록 구성한다. Agoda를 첫 번째 예약 제휴사로 두되, 추후 정식 프로그램과 승인이 확인되는 다른 파트너도 연결할 수 있도록 공급자 중립형 구조를 사용한다.

## 현재 구현
- 호텔 상세 페이지(호텔 slug 기준)에 공통 예약 비교 패널을 자동 표시한다.
- 패널은 기존 호텔 상세 페이지의 `.hotel-booking` 영역 다음에 표시한다. 해당 영역이 없으면 본문 끝에 표시한다.
- 현재 Agoda 및 Coupang Travel 링크는 비활성 상태이며, 추적 URL을 임의로 만들거나 일반 호텔 URL을 제휴 URL처럼 표시하지 않는다.
- 공통 스크립트는 `script.js`, 스타일은 `styles.css`에 있다.
- 현재 제휴 링크가 없는 경우 패널은 “Agoda 제휴 승인 및 호텔별 추적 링크 발급 후…”라는 준비 상태를 표시한다.
- 링크가 설정된 경우 새 탭으로 열고 `rel="sponsored nofollow noopener"`를 적용한다.
- 제휴 링크가 활성화된 경우 패널 안에 수수료 발생 가능성을 고지한다.
- 제휴·광고 고지 페이지 `disclosure.html`는 현재 승인 전 상태와 사진/콘텐츠 사용 원칙을 설명한다.

## Agoda 승인 후 작업 순서
1. Agoda Affiliate Partner Center에서 가입 승인과 사이트 도메인 등록 상태를 확인한다.
2. 해당 계정에서 실제 제공되는 도구(호텔별 텍스트 링크, Hotel Power Ads, 검색 도구, 데이터 피드/API 등)를 확인한다.
3. 사진·호텔 데이터는 계정에 제공되고 해당 도구 약관이 허용하는 범위에서만 사용한다. Agoda 웹사이트를 스크랩하거나 페이지 사진을 직접 내려받아 복제하지 않는다.
4. 각 호텔별로 Agoda가 발급한 실제 추적 링크를 준비하고 호텔 slug와 정확히 매칭한다.
5. `script.js`의 `affiliateConfig.providers.agoda`에서 `enabled: true`로 바꾸고 `links` 객체에 발급된 실제 URL을 추가한다. 예시 URL을 실제 운영에 복사하지 않는다.
6. 호텔명·객실/숙박시설 일치, 국가·도시, 예약 도착 페이지, CID/추적 코드가 맞는지 점검한다.
7. 제휴 고지 문구, 링크 표시, 개인정보/쿠키 안내를 실제 도구 사용 조건에 맞춰 갱신한다.
8. 실제 예약 테스트는 Agoda의 테스트 안내를 따르고 허위 예약이나 자기 예약을 임의로 만들지 않는다.

## 호텔 slug 매핑
- Bali: `capella-ubud`, `viceroy-bali`, `alaya-resort-ubud`, `como-canggu`, `hotel-indigo-seminyak`, `alila-seminyak`, `andaz-bali`, `apurva-kempinski`, `sofitel-nusa-dua`, `novotel-bali-benoa`, `westin-nusa-dua`
- Jakarta: `kempinski-jakarta`, `grand-hyatt-jakarta`, `pullman-jakarta-thamrin`, `langham-jakarta`, `ritz-carlton-jakarta`, `shangri-la-jakarta`, `mandarin-oriental-jakarta`, `jw-marriott-jakarta`, `fairmont-jakarta`, `four-seasons-jakarta`
- Lombok: `pullman-lombok-mandalika`, `novotel-lombok`, `sheraton-senggigi`, `oberoi-lombok`, `the-sira-lombok`, `katamaran-lombok`, `qunci-villas-lombok`, `holiday-resort-lombok`, `sudamala-senggigi`, `pondok-santi-gili`

## 향후 Coupang Travel 등 추가
- Agoda 설정과 별도로 `coupangTravel` 공급자 항목을 둔다.
- 쿠팡 트래블에 해당 사이트/운영자가 가입할 수 있는 공식 여행 제휴 프로그램이 실제 제공되는지, 숙박 링크·콘텐츠·이미지의 사용 범위가 무엇인지 먼저 확인한다.
- 가입 승인, 추적 링크 발급, 광고 고지 요건 확인이 끝난 후에만 `enabled: true`로 바꾸고 링크를 입력한다.
- 쿠팡 파트너스 일반 상품 링크를 쿠팡 트래블 숙박 제휴 링크로 간주하지 않는다.

## 정책상 유의사항
- Agoda FAQ는 웹사이트를 요구하고, 승인 심사 후 Affiliate Center 접근을 제공한다고 안내한다.
- Agoda FAQ는 제휴 파트너에게 제공하는 배너·텍스트 링크·도구와 호텔 데이터 사용을 안내하지만, 그 밖의 콘텐츠 사용이나 수정에는 Agoda의 명시적 허가가 필요하다고 설명한다.
- Agoda의 공개 Online Affiliate Agreement는 비독점 제휴를 규정한다. 다만 실제 가입 시 동의하는 최신 계약과 개별 도구의 조건이 우선한다.
- Agoda의 공식 파트너임을 암시하는 문구를 서면 동의 없이 사용하지 않는다.
- 예약 링크가 실제로 활성화되기 전에는 제휴 수수료를 받는다고 표현하지 않는다.

## 공식 참고
- Agoda Affiliate FAQ: https://partners.agoda.com/id-id/faq.html
- Agoda Online Affiliate Agreement: https://partners.agoda.com/Content/pdf/Agoda_OnlineAffiliateAgreement.pdf
- Coupang Partners: https://partners.coupang.com/
