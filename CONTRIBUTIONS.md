# Contribution Matrix — 신경호

이 문서는 팀 프로젝트에서 **내가 책임 있게 설명할 수 있는 범위**와 **팀이 구현한 범위**를 분리하기 위해 작성했습니다.

## 1. 근거 기준

기여 범위는 다음 네 가지를 함께 확인해 정리했습니다.

1. 최종 팀 README의 역할 표
2. WBS의 담당자 표기
3. 최종 ZIP의 실제 Frontend 코드와 화면 흐름
4. 개인 작업 버전 파일(2026.09.14~09.23)과 최종 코드의 파일·줄 단위 대조

최종 README에는 다음과 같이 기록되어 있습니다.

- 신경호: **프론트엔드 · 발표자료**
- 담당 업무: **서비스 화면 구현, 사용자 인터페이스 구성, 발표자료 준비**
- WBS 프론트엔드 구현: **신경호·류지예**
- WBS AI 챗봇 구현: **김형준·프론트엔드**

팀 저장소에는 제 계정의 커밋이 없습니다. 그래서 커밋 기록 대신 개인 작업 버전 파일로 근거를 보완했습니다. 제가 만든 파일 10개가 최종 저장소에 바이트 단위로 같게 남아 있습니다(예: `api.js`, `base.css`, `forms.css`, `test_profile_region.py`). 반대로 어느 개인 버전에도 없는 코드는 제 구현으로 주장하지 않습니다.

따라서 파일 단위의 단독 저작권을 주장하기보다, **기능 단위로 기여 성격을 구분**했습니다.

---

## 2. Contribution Matrix

| 영역 | 최종 구현에서 확인한 내용 | 내 기여 표현 | 팀 구현/협업 범위 | 신뢰도 |
|---|---|---|---|---|
| 공통 Layout | profile rail, topbar, bookmark navigation, 공통 CSS | UI 구성·고도화 (`base.css` 개인 버전과 동일) | Django context, auth | 높음 |
| 데이터 어댑터 | `api.js`, 회원/게스트 저장 키 분리 | 설계·구현 (개인 v18과 동일) | 이후 서버 API 전환 | 높음 |
| 프로필 지역 필터 | 세션 프로필 기준 추천 범위, Django 테스트 15개 | 구현 (`profile_demo.py`, `test_profile_region.py` 개인 버전과 동일) | 이후 프로필 입력 폼 변경 | 높음 |
| HOME | 운동방, quick recommendation, 기록/레벨 상태, 친구 한마디 | 화면/interaction 공동 구현 | 기록 API, 레벨 계산, room state 저장 | 높음 |
| 추천 Form | 지역/GPS mode, 종목, 시간, 이동수단 입력 | Frontend UX·상태 처리 | 추천 API/DB | 높음 |
| 추천 결과 | score, reasons, operation notice, paging | 결과 카드 화면(MOCK 단계부터) | 추천 점수 산출, 실제 API 응답 렌더링 정리 | 중~높음 |
| 추천 상세 | breakdown, 환경 수치, AED/안전정보 | **내 구현으로 주장하지 않음** — 기능이 들어간 화면 반영에 참여 | 상세 dialog 코드, 환경/안전 데이터 | 명확 |
| 장소 결정 | 선택 저장 → 카카오맵 새 탭 | **내 구현으로 주장하지 않음** — 기능이 들어간 화면 반영에 참여 | 선택 저장 API, 빈 탭 선생성 지도 전환 코드 | 명확 |
| AI 코치 화면 | NPC launcher, teaser, chat panel 배치, 데이터 출처 로고 | NPC 화면·배치 패치 구현(09.23) | 답변 escape 형식화, 캐릭터 드래그·위치 저장 | 높음 |
| 프로필 | 캐릭터/분위기/지역/종목/이동 설정 UI | Frontend 공동 구현 | 저장 로직, 여성 캐릭터(류지예) | 높음 |
| 회원가입·로그인 | 오프닝·가입·로그인 화면, 게스트 모드 | 병합, 게스트 모드·저장 데이터 분리 | 화면·인증 코드(류지예) | 높음 |
| 친구 | 친구 코드 조회/요청 UI, 요청 modal | Frontend 공동 구현 | friend model/API | 높음 |
| 방 꾸미기 | drag/drop, item/skin UI, level lock 표현 | Frontend interaction 공동 구현 | server persistence/level API | 중~높음 |
| 공공데이터 출처 | 5개 기관 data provenance ribbon | UI 표현/링크 구성 | 실제 데이터 수집 | 높음 |
| 배포 | Render, gunicorn, WhiteNoise | 배포 점검 가이드 작성, 배포 진행(팀원 계정 사용) | 배포 계정, 설정 파일 | 높음 |
| 발표자료 | 문제→데이터→추천→파이프라인→결과 시각화 | 자료 구성 공동 담당 | 팀 기술 내용 검토 | 높음 |
| 데이터 파이프라인 | RAW/PROCESSED/DQ/Scheduler | **내 구현으로 주장하지 않음** | 데이터 엔지니어링 담당 | 명확 |
| 추천 알고리즘 | 규칙 기반 score | **내 구현으로 주장하지 않음** | Backend/팀 | 명확 |
| DB/PostGIS | Supabase PostgreSQL, spatial query | **내 구현으로 주장하지 않음** | Data/Backend | 명확 |
| OpenAI server logic | prescription DB search + Responses API | **내 구현으로 주장하지 않음** | Backend(김형준) | 명확 |

---

## 3. 면접에서 사용하는 표현

### 적절한 표현

- “백엔드가 준비되기 전에 `api.js` 어댑터로 화면 흐름을 먼저 검증했고, API가 생기면 메서드 안쪽만 바꾸도록 설계했습니다.”
- “추천 범위는 요청 값이 아니라 서버 세션의 프로필로 정하고, 이를 확인하는 Django 테스트 15개를 작성했습니다. 작성 시점 폼 기준으로는 모두 통과하지만, 최종본에서 프로필 입력 폼이 바뀐 뒤 테스트를 함께 갱신하지 못해 9개가 실패합니다. 폼 변경과 테스트 갱신을 함께 확인하는 CI가 없었던 것이 한계입니다.”
- “AI 코치 **NPC 화면과 배치**를 구현했고, 서버 로직은 팀원 코드에 화면을 연결했습니다.”
- “프론트엔드 2명이 공동 담당했고, 저는 특히 **서비스 화면 구성, 추천 결과 표현, 캐릭터 기반 UI와 발표자료**에 집중했습니다.”

### 피해야 할 표현

- “추천 알고리즘을 제가 개발했습니다.”
- “공공데이터 파이프라인을 제가 구축했습니다.”
- “AI 운동처방 시스템을 제가 전부 개발했습니다.”
- “Frontend 전체를 혼자 만들었습니다.”
- “추천 상세 팝업과 지도 새 탭 전환(팝업 차단 회피)을 제가 구현했습니다.”
- “AI 답변 escape 처리와 캐릭터 드래그 위치 저장을 제가 구현했습니다.”

---

## 4. 코드 리뷰 포인트

면접에서 코드 질문을 받으면 다음 순서로 설명하는 것이 좋습니다.

1. `snippets/api-adapter-excerpt.js` — 화면과 데이터 출처 분리, 회원/게스트 저장 키 분리 (본인 작성)
2. `snippets/profile-region-test-excerpt.py` — 세션 기준 추천 범위와 Django 테스트 (본인 작성, 최종본 폼 변경 후 미갱신)
3. `snippets/chatbot-ui-excerpt.js`의 `positionNpcLayout` — 메인 프레임과 스크롤바 사이 폭 계산 (본인 작성 구간)
4. `snippets/recommendation-ui-excerpt.js` — 입력 → 카드 → 상세 → 결정 흐름. 상세·결정 코드는 팀원 코드이므로 동작 원리만 설명

`snippets/README.md`에 파일별로 본인 작성 구간과 팀 코드 구간을 표시했습니다.
