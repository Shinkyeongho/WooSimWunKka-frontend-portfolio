/** 운동 기록. 종목과 상관없이 칼로리 하나만 쌓는다. */

const MAX_ENTRIES = 30;

export const EMPTY_PROGRESS = { total_calories: 0, entries: [] };

export const normalizeProgress = value => ({
  total_calories: Math.max(0, Number(value?.total_calories || 0)),
  entries: Array.isArray(value?.entries) ? value.entries : [],
});

/** 기록을 더한 새 값. 더할 칼로리가 없으면 받은 값을 그대로 돌려준다. */
export const addCalories = (progress, calories, time) => {
  const amount = Math.max(0, Math.round(Number(calories || 0)));
  if (!amount) return progress;
  const entry = {
    calories: amount,
    created_at: time.toISOString(),
    label: time.toLocaleDateString("ko-KR", { month: "2-digit", day: "2-digit" }),
  };
  return {
    total_calories: progress.total_calories + amount,
    entries: [entry, ...progress.entries].slice(0, MAX_ENTRIES),
  };
};
