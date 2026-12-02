# 호텔 공식 링크 및 예약 경로 QA 기록

작성일: 2026-12-02

## 범위

발리 11개, 롬복 10개, 자카르타 10개로 총 31개 호텔 상세 HTML 페이지를 확인했습니다.

## 점검 결과

- 31개 상세 페이지 모두 호텔 또는 브랜드의 공식 홈페이지로 연결되는 외부 링크를 포함합니다.
- 페이지별 공식 객실·사진 갤러리 링크가 있는 경우 함께 확인했습니다.
- 예약 경로는 호텔마다 공식 홈페이지 내 예약 위젯, 브랜드 예약 시스템 또는 공식 예약 엔진으로 다릅니다. 주소가 검증되지 않은 별도 예약 URL은 만들지 않았습니다.
- Accor 호텔은 Accor 공식 호텔 예약 페이지 링크가 포함된 경우 해당 페이지로 바로 연결됩니다.
- Marriott, Hyatt, Kempinski, Langham, Oberoi, Four Seasons 등은 각 브랜드 공식 호텔 페이지에서 객실·예약 기능을 이용할 수 있도록 공식 페이지를 연결했습니다.

## 공식 사이트 실시간 확인 표본

2026-12-02 웹 확인에서 다음 공식 페이지를 열어 호텔명 및 예약 관련 기능을 확인했습니다.

- Capella Ubud: 공식 사이트에 숙박 예약 진입점이 표시됨
- Viceroy Bali: 공식 사이트에 Book Your Stay 및 객실 정보 표시
- Grand Hyatt Jakarta: 공식 호텔 정보와 예약 연락처 표시
- Sheraton Senggigi: Marriott 공식 사이트에 Check Availability 및 객실/다이닝/갤러리 메뉴 표시
- The Langham, Jakarta: 공식 사이트에 Reserve 진입점 표시
- Four Seasons Hotel Jakarta: 공식 사이트에 Check Rates 진입점 표시
- Hotel Indonesia Kempinski Jakarta: 공식 사이트에 Book 및 객실/오퍼 정보 표시
- Qunci Villas: 공식 사이트에 Book Now 버튼 표시
- Katamaran Hotel & Resort: 공식 사이트에 객실 및 다이닝 안내 표시
- The Oberoi, Lombok: 공식 사이트에 Book your stay 및 Lombok 호텔 페이지 표시
- Pullman Jakarta Indonesia: 공식 사이트에 객실·갤러리·다이닝 메뉴 표시

## 수정 사항

- `hotels/oberoi-lombok.html`의 공식 갤러리 URL이 잘못된 내부 CMS 경로를 가리키던 문제를 발견했습니다.
- 공식 홈페이지 갤러리 메뉴에서 확인한 정식 URL `https://www.oberoihotels.com/hotels-in-lombok/gallery/`로 교체했습니다.
- 수정 후 GitHub 파일을 다시 가져와 새 URL 존재 및 이전 URL 제거를 확인했습니다.

## 남은 주의 사항

- 공식 홈페이지 링크는 제휴 예약 링크가 아닙니다. 승인되지 않은 제휴 추적 파라미터를 붙이지 않습니다.
- 각 호텔의 실제 예약 가능 여부와 요금은 사용자가 공식 사이트에서 날짜·인원수를 입력해야 확인할 수 있습니다.
- 표본으로 실시간 확인한 사이트와 저장소 HTML에 공식 도메인이 기재된 사이트를 구분합니다. 31개 외부 사이트 모두의 동적 예약 폼을 자동으로 제출하거나 실제 예약 단계까지 테스트한 것은 아닙니다.
- 사진의 재게시 권리는 공식 사이트 링크 또는 갤러리 링크만으로 확보되지 않습니다. 사진 사용 허가가 별도로 확인되기 전까지 무단 추가하지 않습니다.
