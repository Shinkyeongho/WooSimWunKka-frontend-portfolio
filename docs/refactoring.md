# 리팩토링 기록

프로젝트가 끝난 뒤(2026.12) 신경호가 다시 정리한 기록입니다. 코드 작성과 시험 실행에는 Claude를 사용했습니다.

정리는 두 저장소에 나뉘어 있습니다.

| 저장소 | 정리한 것 |
| --- | --- |
| 이 저장소 | 직접 작성한 프론트엔드 코드 2개. 데이터 출입구(`api.js`)와 AI 코치 대화창의 배치 계산 |
| [WooSimWunKka](https://github.com/Shinkyeongho/WooSimWunKka/blob/main/docs/refactoring.md) | 팀이 함께 만든 서비스 전체. 화면을 ES Module로 나누고, 문제 9가지를 고치고, 자동 시험을 추가 |

## 정리한 기준

1. 여러 곳에 적힌 값은 한 곳에 이름을 붙여 둔다.
2. 같은 일을 하는 코드는 함수 하나로 모은다.
3. 폴더와 파일은 역할로 나누고, 부르는 방향을 한쪽으로 맞춘다.
4. 바뀔 수 있는 것은 밖에서 넣어 준다.

## 데이터 출입구

백엔드가 완성되기 전에 화면 흐름을 확인하려고 만든 코드입니다. 화면은 함수만 부르고, 데이터가 어디에 있는지는 모릅니다. 원본은 예시 값, 값 고치기, 저장, 추천이 `api.js` 하나(262줄)에 있었습니다.

```text
src/data/
├── app_data.js          # 화면이 부르는 함수. 저장 위치와 추천 방법을 받아서 만든다
├── browser_store.js     # 저장 위치: 브라우저 저장소. 회원과 게스트를 나눈다
├── sample_recommend.js  # 추천 방법: 예시 추천
├── profile.js           # 프로필과 메이트의 빈 값 채우기
├── friends.js           # 친구 코드로 찾기
├── workout.js           # 운동 기록 더하기
├── labels.js            # 종목, 이동수단, 기분의 이름표
└── samples.js           # 예시 값
```

원본에서는 서버 API가 생기면 함수 안쪽을 고쳐야 했습니다. 지금은 바뀔 것을 만들 때 넣어 줍니다.

```js
// 백엔드가 없을 때
const data = createAppData({ store: browserStore(localStorage) });

// 추천 API가 생겼을 때. 화면과 app_data.js는 그대로 둔다
const data = createAppData({ store: browserStore(localStorage), recommend: askServer });
```

`askServer`는 조건을 받아 추천 목록을 돌려주는 함수입니다. 실제 서비스의 추천 API에 연결한 것은 아니고, [`tests/swap.test.js`](../tests/swap.test.js)에서 가짜 함수로 바꿔 끼워 확인했습니다.

## AI 코치 대화창의 배치

원본 `positionNpcLayout`은 화면에서 값을 재고, 계산하고, 스타일을 바꾸는 일을 함께 했습니다. [`src/coach/panel_layout.js`](../src/coach/panel_layout.js)에서는 둘로 나눴습니다.

- `panelStyle`: 숫자를 받아 자리를 계산합니다. 브라우저가 없어도 확인할 수 있습니다.
- `placePanel`: 화면에서 값을 재고, 계산한 자리를 넣습니다.

원본에 있던 숫자(최소 폭 230, 간격 3과 16 등)에는 이름을 붙였습니다. 캐릭터를 끌어서 옮겼을 때의 자리는 팀원이 만든 코드라 넣지 않았습니다.

### 고친 문제

넓은 창에서 연 대화창은 창을 한 번에 좁히면 넓을 때의 크기가 남았습니다. 서비스 화면을 시험용으로 띄워 확인했을 때 폭 2560에서 500으로 줄이면 왼쪽 57px이 잘렸습니다. 좁은 화면에서는 자리와 함께 크기도 CSS에 맡기도록 두 저장소에서 고쳤습니다. 이 경우만 원본과 다르고, 처음부터 좁거나 넓은 화면에서 열 때는 같습니다.

## 같은 동작인지 확인한 방법

원본을 [`tests/original/`](../tests/original/)에 그대로 두고, 같은 입력을 원본과 정리한 코드에 넣어 비교합니다.

| 비교한 것 | 입력 | 결과 |
| --- | --- | --- |
| 데이터 함수 | 회원과 게스트가 저장, 친구 추가, 기록을 차례로 부르기. 빈 값, 깨진 값, 저장소가 막힌 경우 포함 | 돌려준 값과 저장된 글자가 같음 |
| 예시 추천 | 종목, 이동 범위, 운동 시간의 조합 126가지 | 점수와 순서가 같음 |
| 대화창 배치 | 창 크기, 스크롤바, 캐릭터 자리의 조합 14,238가지 | 스타일이 같음 |

Chromium에서도 창 크기 8가지로 대화창의 실제 자리를 원본과 비교했고 모두 같았습니다.

코드에 일부러 실수 25가지를 넣었을 때 시험이 모두 찾았습니다. 처음에는 24가지만 찾아서, 빠진 경우(코드는 다르고 이름이 같은 친구)를 시험에 더했습니다.

Node.js 22가 있으면 설치 없이 실행할 수 있습니다. 코드를 올릴 때마다 [GitHub Actions](../.github/workflows/tests.yml)도 같은 시험을 실행합니다.

```bash
npm test
```

## 알아 둘 것

- 이 저장소의 `src/`는 발췌해서 정리한 코드이고, 서비스 화면은 없습니다. 실제 화면에서 쓰는 코드는 WooSimWunKka의 [`data/api.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/c30432b/frontend/static/assets/js/data/api.js)와 [`coach/panel_layout.js`](https://github.com/Shinkyeongho/WooSimWunKka/blob/c30432b/frontend/static/assets/js/coach/panel_layout.js)입니다.
- 두 저장소의 데이터 출입구는 범위가 다릅니다. 서비스에서는 친구 추가, 운동 기록, 추천이 서버로 옮겨져 쓰지 않는 함수를 뺐고, 여기에는 원본의 함수가 모두 있습니다.
- 프로필 지역 필터는 서버(Django)와 함께 움직이는 코드라 WooSimWunKka의 [`demo/`](https://github.com/Shinkyeongho/WooSimWunKka/tree/c30432b/frontend/demo)에서 정리했습니다. 최종본에서 실패하던 시험 9개도 그곳에서 고쳐 15개가 모두 통과합니다.
- `snippets/`는 팀 최종본의 모습을 보여 주는 발췌라 고치지 않았습니다. 정리한 뒤의 파일은 [`snippets/README.md`](../snippets/README.md)에 적었습니다.
