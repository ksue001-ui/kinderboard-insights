# NAEYC 유아교육 인사이트 | 킨더보드

NAEYC 원문에 기반한 한국어 해설과 유치원·어린이집 현장 적용 제안을 제공하는 정적 웹사이트입니다. NAEYC 공식 한국어 사이트가 아닙니다.

## 게시

GitHub 저장소 Settings → Pages → Build and deployment에서 Source를 Deploy from a branch, Branch를 main, 폴더를 / (root)로 선택해 저장합니다. Pages가 제공하는 게시 완료 URL을 확인합니다.

웹사이트는 index.html, style.css, app.js, data.js, reports.js, updates.js, updates.json 및 reports/로 구성됩니다. 외부 서버나 방문자 로그인이 필요하지 않습니다. 저장한 글은 방문자의 브라우저에만 보관됩니다.

## 콘텐츠 운영

정기 분석의 공개 결과는 updates.json에 누적하며 주간·월간 목록과 상세 글에 반영됩니다. 갱신 구조와 검증 기준은 [PUBLICATION.md](PUBLICATION.md)를 참조하세요. 정기 분석은 별도로 연결된 예약 작업에서 수행합니다. 저장소를 만들거나 Pages를 켜는 것만으로 분석이 실행되지는 않습니다.

최초 수록 자료의 확인일은 2026-11-11입니다. 자료실 PPT는 표기된 날짜의 공개 요약이며 내부 보고서가 아닙니다. 회원 원문 전문·로그인 정보·내부 사업전략을 저장하지 않습니다.

## 확인 범위

JavaScript 구문, 업데이트 스키마·회차 참조, 주요 경로 렌더링, PPT 파일 구조를 검사합니다. 현재 작업 환경에서는 실제 브라우저 및 PowerPoint 렌더링을 검수하지 못했습니다.


## 누적 조회수 (2026-12-08)

Hits.sh의 공유 카운터를 views.js에서 이미지로 호출합니다. 페이지 ID만 사용하며 사용자 식별값·쿠키·계정정보는 직접 전달하지 않습니다. referrerPolicy: no-referrer를 적용합니다. 브라우저의 기본 네트워크 정보는 외부 서비스가 수신할 수 있습니다.

- 카운터 경로: https://hits.sh/ksue001-ui.github.io/kinderboard-insights/{key}.svg
- site-total: 정상 경로 방문당 한 번 증가하며 메인에서만 표시합니다.
- edition-{id}, article-{id}: 해당 회차 및 상세 글의 개별 조회수입니다.
- 같은 경로가 데이터 로딩으로 다시 렌더링되어도 추가 요청하지 않고 이미 로드한 이미지 노드를 옮깁니다. 다른 경로에서 돌아오거나 새로고침하면 다시 집계합니다.
- 새 회차도 자동 적용됩니다. 사용자 검색어·필터값은 카운터 키에 포함하지 않습니다.
- 2026-12-08 설치 후 성공한 집계 요청부터 누적합니다. 과거 조회수를 추정하거나 extraCount를 설정하지 않습니다. 서비스 오류·지연에는 '집계 확인 중'을 표시합니다.
- 읽기 전용 서버 저장 검증: https://hits.sh/api/urns/ksue001-ui.github.io/kinderboard-insights/{key} 의 total. 이 URL은 집계를 증가시키지 않습니다.
- 무료 공개 카운터이므로 임의 요청·봇·차단 및 서비스 가용성의 영향을 받을 수 있습니다. 고유 방문자 수나 정산·검증된 사업 KPI가 아닙니다. 전체와 개별 요청 중 하나만 실패하면 합계와 부분집계는 다를 수 있습니다.
