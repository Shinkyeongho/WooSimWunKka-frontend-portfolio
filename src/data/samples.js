/** 서버가 준비되기 전에 화면을 확인하려고 만든 예시 값. 실제 회원이나 시설이 아니다. */

export const SAMPLE_PROFILE = {
  id: 7,
  nickname: "우심이",
  message: "오늘도 일단 움직이자.",
  avatar_gender: "male",
  friend_code: "USIM-7K29",
  province: "서울특별시",
  district: "관악구",
  neighborhood: "봉천동",
  preferred_sports: ["running", "fitness"],
  transport: "walk",
  max_travel_minutes: 20,
  level: 7,
  streak_days: 4,
  pet_exp_percent: 72,
  mood: "ready",
  mood_note: "오늘은 가볍게 움직이고 싶어요.",
};

export const SAMPLE_MATE = { type: "human", style: "performance", room: "track", name: "MOVE 07" };

export const SAMPLE_TALKS = [
  { author: "민수", text: "오늘 러닝 완료 🔥", time: "08:12" },
  { author: "지훈", text: "난 저녁에 헬스 갈 예정", time: "08:41" },
  { author: "하늘", text: "오늘도 일단 움직여보자!", time: "09:03" },
];

export const SAMPLE_DIARY = [
  { date: "09.16", sport: "running", calories: 420, place: "관악구", score: 420, pet_exp: 42 },
  { date: "09.14", sport: "fitness", calories: 350, place: "관악구", score: 350, pet_exp: 35 },
  { date: "09.12", sport: "cycling", calories: 610, place: "한강", score: 610, pet_exp: 61 },
];

/** 친구 코드로 찾을 수 있는 사람들. */
export const FRIEND_DIRECTORY = [
  { friend_code: "USIM-M520", nickname: "민수", region: "강남구", sport: "running", preferred_sports: ["running", "fitness"], calories: 520, color: "#ffd75f", status: "오늘 러닝 완료", message: "퇴근 후 한 바퀴 같이 달려요.", mood: "energy", pose: "thumb" },
  { friend_code: "USIM-J380", nickname: "지훈", region: "마포구", sport: "fitness", preferred_sports: ["fitness", "crossfit"], calories: 380, color: "#74caff", status: "저녁 헬스 예정", message: "무리하지 말고 꾸준하게!", mood: "calm", pose: "tie" },
  { friend_code: "USIM-HANE", nickname: "하늘", region: "송파구", sport: "cycling", preferred_sports: ["cycling", "running"], calories: 0, color: "#d2b0ff", status: "오늘은 아직 운동 전", message: "날씨 좋으면 자전거 타러 가요.", mood: "ready", pose: "main" },
  { friend_code: "USIM-SEON", nickname: "서연", region: "동작구", sport: "running", preferred_sports: ["running", "cycling"], calories: 240, color: "#f0a58b", status: "오늘 저녁 러닝 예정", message: "가볍게라도 같이 움직여요.", mood: "happy", pose: "wave" },
];

export const SAMPLE_FRIENDS = FRIEND_DIRECTORY.slice(0, 3);

export const SAMPLE_FACILITIES = {
  running: [
    { name: "관악산 둘레길", type: "러닝", travel: 13, indoor: false, score: 92, reasons: ["이동 범위 안", "충분한 러닝 시간 확보", "프로필 선호 종목과 일치"] },
    { name: "도림천 러닝 코스", type: "러닝", travel: 18, indoor: false, score: 86, reasons: ["왕복 이동시간 적합", "러닝 동선 확보", "가벼운 운동에 적합"] },
  ],
  cycling: [
    { name: "한강 자전거길 진입 구간", type: "자전거", travel: 19, indoor: false, score: 90, reasons: ["자전거 이동 동선 확보", "운동시간 충분", "프로필 이동범위 안"] },
    { name: "안양천 자전거길", type: "자전거", travel: 24, indoor: false, score: 82, reasons: ["장거리 라이딩 가능", "추천 시간대 적합", "복귀 시간 계산 가능"] },
  ],
  crossfit: [
    { name: "관악 크로스핏 박스", type: "크로스핏", travel: 16, indoor: true, score: 89, reasons: ["실내 운동", "기능성 트레이닝", "이동 범위 안"] },
    { name: "신림 크로스핏 스튜디오", type: "크로스핏", travel: 20, indoor: true, score: 84, reasons: ["복합 운동 가능", "날씨 영향 적음", "수업 시간 확인 권장"] },
  ],
  fitness: [
    { name: "관악구민종합체육센터", type: "헬스", travel: 12, indoor: true, score: 94, reasons: ["이동시간 짧음", "실내시설", "프로필 선호 종목과 일치"] },
    { name: "봉천 생활체육센터", type: "헬스", travel: 17, indoor: true, score: 88, reasons: ["운동시간 충분", "대중교통 접근 가능", "실내시설"] },
  ],
};
