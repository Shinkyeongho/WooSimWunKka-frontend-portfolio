# Focused code excerpts

이 폴더의 파일은 면접 리뷰용 **발췌본**이며, 단독으로 실행되는 애플리케이션이 아닙니다.

팀 저장소에는 제 계정의 커밋이 없어서, 누가 어떤 코드를 썼는지는 **개인 작업 버전 파일(2026.09.14~09.23)과 팀 최종 코드를 대조해** 구분했습니다. 개인 버전에 있던 파일이 최종본과 바이트 단위로 같으면 "본인 작성", 어느 개인 버전에도 없는 코드는 "팀 코드"로 표시합니다.

## 1. 본인 작성 코드

| File | Original source | 근거 | What it demonstrates |
|---|---|---|---|
| `api-adapter-excerpt.js` | `frontend/static/assets/js/api.js` | 개인 v18(09.18)과 최종본이 바이트 동일 | 백엔드 완성 전 화면 검증용 데이터 어댑터, 회원/게스트 저장 키 분리, 서버 API로 바꿀 자리 |
| `profile-region-test-excerpt.py` | `frontend/profile_demo.py`, `frontend/test_profile_region.py` | 개인 profile_region_patch(09.14)와 최종본이 바이트 동일 | 요청 값이 아니라 서버 세션 프로필로 추천 범위를 정하는 규칙과 그 Django 테스트(작성 시점 폼 기준 15개 통과, 최종본에서 실패하던 9개는 2026.12에 수정) |

## 2. 팀 최종 코드 발췌 (구간별 출처 표시)

| File | Original source | 본인 작성 구간 | 본인 작성이 아닌 구간 |
|---|---|---|---|
| `chatbot-ui-excerpt.js` | `frontend/static/assets/js/chatbot.js` | `positionNpcLayout`의 폭 계산·좁은 화면 fallback (09.23 NPC 패치 v2~v12) | 답변 escape 형식화, 캐릭터 드래그·위치 저장(09.29 이후 팀 코드), CSRF·전송 흐름(09.22 받은 기본 코드) |
| `recommendation-ui-excerpt.js` | `frontend/static/assets/js/recommend.js` | 종목 1개 선택 확인(v1 입력 폼) | 점수 근거 상세 dialog, 선택 저장, 카카오맵 새 탭 전환(09.29 이후 팀 코드), 결과 카드 렌더링(09.22 팀 통합본) |
| `data-and-ai-ui-excerpt.html` | `frontend/templates/frontend/base.html` | 데이터 출처 리본과 5개 기관 링크, NPC 말풍선·launcher 마크업(09.23 패치 v2~v7) | 대화창 기본 구조 일부(09.22 받은 코드), 로고 카드 세부 속성(이후 팀 수정) |
| `chatbot-and-data-ribbon.css` | `frontend/static/assets/css/chatbot.css` | NPC 대화창·말풍선 스타일과 반응형 배치, 출처 로고 그리드 반응형 규칙(09.23 패치, 발췌 줄의 대부분) | 리본 기본 스타일·dock 크기 수정(이후 팀 수정), 용 펫 선택 모달(팀 코드) |

추천 상세 dialog와 지도 새 탭 전환은 제가 작성한 코드가 아닙니다. 저는 이 기능이 들어간 추천 화면을 반영하는 쪽으로 참여했고, 면접에서는 동작 원리만 설명합니다.

## 3. 정리한 뒤의 코드 (2026.12)

발췌는 프로젝트가 끝났을 때의 모습 그대로 두고, 다시 정리한 코드는 따로 두었습니다. 팀 코드는 구조만 정리한 것이고 처음 만든 사람은 위의 표와 같습니다. 자세한 내용은 [`../docs/refactoring.md`](../docs/refactoring.md)에 있습니다.

| 발췌 | 이 저장소 | 서비스에서 쓰는 코드 (WooSimWunKka) |
|---|---|---|
| `api-adapter-excerpt.js` | [`src/data/`](../src/data/) | [`data/api.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/data/api.js), [`data/labels.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/data/labels.js), [`data/samples.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/data/samples.js) |
| `profile-region-test-excerpt.py` | 없음 | [`demo/views.py`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/demo/views.py), [`demo/catalog.py`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/demo/catalog.py), [`tests/test_profile_region.py`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/tests/test_profile_region.py) |
| `chatbot-ui-excerpt.js` | [`src/coach/panel_layout.js`](../src/coach/panel_layout.js) (대화창 배치만) | [`coach/chat.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/coach/chat.js), [`coach/messages.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/coach/messages.js), [`coach/panel_layout.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/coach/panel_layout.js), [`coach/dock.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/coach/dock.js), [`coach/teaser.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/coach/teaser.js) |
| `recommendation-ui-excerpt.js` | 없음 | [`recommend/results.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/recommend/results.js), [`recommend/detail.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/recommend/detail.js), [`recommend/choose.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/recommend/choose.js), [`pages/recommend.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/6062d93/frontend/static/assets/js/pages/recommend.js) |
| `data-and-ai-ui-excerpt.html`, `chatbot-and-data-ribbon.css` | 없음 | 바꾸지 않음 |

## 4. Contribution boundary

최종 팀 README는 Frontend 구현을 **신경호·류지예**, AI 챗봇 구현을 **김형준·프론트엔드**로 기록합니다. 이 발췌본은 원본 파일 전체의 단독 작성 증거가 아닙니다. 자세한 구분은 [`../CONTRIBUTIONS.md`](../CONTRIBUTIONS.md)를 봅니다.

For the complete application, review the team repository:
https://github.com/encore-ai-campus/mlo-02-p1-team3
