/** 시험에서 브라우저 대신 쓰는 것과, 입력을 만드는 도우미. */

/** 이름마다 적은 값을 하나씩 골라 만들 수 있는 모든 조합. */
export const combinations = choices => Object.entries(choices).reduce(
  (rows, [name, values]) => rows.flatMap(row => values.map(value => ({ ...row, [name]: value }))),
  [{}],
);

/** localStorage와 같은 함수를 가진 저장소. rows에 저장된 글자가 그대로 남는다. */
export const fakeStorage = (rows = {}) => ({
  rows: { ...rows },
  getItem(key) { return Object.hasOwn(this.rows, key) ? this.rows[key] : null; },
  setItem(key, value) { this.rows[key] = String(value); },
});

export const fakeView = ({ width, height, scrollbar = 0 }) => ({
  innerWidth: width,
  innerHeight: height,
  document: { documentElement: { clientWidth: width - scrollbar } },
});

const elementAt = rect => ({ getBoundingClientRect: () => rect });

/** 아무 자리도 정하지 않은 스타일. 브라우저처럼 빈 글자로 시작한다. */
export const noStyle = () => ({ left: "", right: "", top: "", bottom: "", width: "", maxWidth: "", height: "" });

export const fakeCoach = ({ shellRight, launcherTop, hidden = false }) => ({
  panel: { hidden, style: noStyle() },
  shell: elementAt({ right: shellRight }),
  launcher: elementAt({ top: launcherTop }),
});
