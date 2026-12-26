/** 저장된 값(running, ready 등)을 화면에 보일 이름으로 바꾸는 표. 종목이나 기분을 더할 때는 한 줄을 적는다. */

export const SPORTS = {
  running: { label: "러닝", icon: "🏃" },
  cycling: { label: "자전거", icon: "🚲" },
  crossfit: { label: "크로스핏", icon: "CF" },
  fitness: { label: "헬스", icon: "🏋️" },
};

export const TRANSPORTS = {
  walk: "도보",
  transit: "대중교통",
};

export const MOODS = {
  ready: { label: "가볍게 시작", code: "READY" },
  energy: { label: "의욕 충전", code: "FULL POWER" },
  happy: { label: "기분 좋음", code: "GOOD DAY" },
  calm: { label: "여유로움", code: "EASY PACE" },
  tired: { label: "조금 피곤", code: "LOW BATTERY" },
};

const RENAMED_SPORTS = { hyrox: "crossfit" };

/** 예전 이름으로 저장된 종목을 지금 이름으로 바꾼다. */
export const currentSport = sport => Object.hasOwn(RENAMED_SPORTS, sport) ? RENAMED_SPORTS[sport] : sport;

/** 종목 목록이 비었거나 목록이 아니면 null. */
export const currentSports = sports => Array.isArray(sports) && sports.length ? sports.map(currentSport) : null;

export const isMood = mood => Object.hasOwn(MOODS, mood);
