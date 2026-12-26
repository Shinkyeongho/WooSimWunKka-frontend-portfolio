/**
 * 서버의 추천이 없을 때 쓰는 예시 추천. 실제 추천 점수는 팀 백엔드가 계산한다.
 * 이동시간이 범위를 넘으면 넘은 만큼 점수를 빼고, 점수가 높은 순서로 돌려준다.
 */
import { currentSport } from "./labels.js";
import { SAMPLE_FACILITIES } from "./samples.js";

const RESPONSE_DELAY = 220; // 서버를 기다리는 화면도 볼 수 있게 조금 늦게 돌려준다(ms).
const DEFAULT_SPORT = "running";
const DEFAULT_TRAVEL_MINUTES = 20;
const DEFAULT_AVAILABLE_MINUTES = 60;
const TRAVEL_MARGIN = 8;
const MIN_EXERCISE_MINUTES = 10;
const SCORE_RANGE = { min: 60, max: 99 };

const within = ({ min, max }, value) => Math.max(min, Math.min(max, value));

export const rankSamples = ({ province, district, sport, available_minutes, transport, max_travel_minutes }) => {
  const key = currentSport(sport || DEFAULT_SPORT);
  const travelLimit = Number(max_travel_minutes || DEFAULT_TRAVEL_MINUTES);
  const totalMinutes = Number(available_minutes || DEFAULT_AVAILABLE_MINUTES);
  return (SAMPLE_FACILITIES[key] || SAMPLE_FACILITIES[DEFAULT_SPORT]).map((facility, index) => {
    const travel = Math.min(facility.travel, travelLimit + TRAVEL_MARGIN);
    return {
      id: `${key}-${index + 1}`,
      ...facility,
      sport: key,
      province,
      district,
      transport,
      travel_minutes: travel,
      available_exercise_minutes: Math.max(MIN_EXERCISE_MINUTES, totalMinutes - travel * 2),
      score: within(SCORE_RANGE, facility.score - Math.max(0, travel - travelLimit)),
    };
  }).sort((a, b) => b.score - a.score);
};

export const recommendSamples = async conditions => {
  await new Promise(resolve => setTimeout(resolve, RESPONSE_DELAY));
  return rankSamples(conditions);
};
