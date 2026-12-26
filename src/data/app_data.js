/**
 * 화면이 쓰는 데이터의 출입구.
 *
 * 화면은 여기서 돌려준 함수만 부르고, 데이터가 어디에 있는지는 모른다.
 * 바뀔 수 있는 것은 만들 때 넣어 준다.
 *   store      저장 위치 (browser_store.js 참고)
 *   recommend  추천을 찾는 방법. 서버가 준비되면 서버에 묻는 함수로 바꾼다
 *   now        현재 시각
 */
import { findFriend, friendCode, isSameFriend, normalizeFriend } from "./friends.js";
import { MOODS, SPORTS, TRANSPORTS } from "./labels.js";
import { normalizeMate, normalizeProfile } from "./profile.js";
import { recommendSamples } from "./sample_recommend.js";
import { SAMPLE_DIARY, SAMPLE_FRIENDS, SAMPLE_MATE, SAMPLE_PROFILE, SAMPLE_TALKS } from "./samples.js";
import { EMPTY_PROGRESS, addCalories, normalizeProgress } from "./workout.js";

const MAX_TALKS = 12;
const CLOCK = { hour: "2-digit", minute: "2-digit", hour12: false };

export const createAppData = ({ store, recommend = recommendSamples, now = () => new Date() }) => {
  const save = (name, value) => {
    store.write(name, value);
    return value;
  };

  const getProfile = () => normalizeProfile(store.read("profile", SAMPLE_PROFILE));
  const saveProfile = profile => normalizeProfile(save("profile", normalizeProfile(profile)));

  const getMate = () => normalizeMate(store.read("mate", SAMPLE_MATE));
  const saveMate = mate => normalizeMate(save("mate", normalizeMate(mate)));

  const getTalks = () => store.read("talks", SAMPLE_TALKS);
  const addTalk = (text, author) => {
    const talk = { author, text, time: now().toLocaleTimeString("ko-KR", CLOCK) };
    return save("talks", [talk, ...getTalks()].slice(0, MAX_TALKS));
  };

  const getDiary = () => store.read("diary", SAMPLE_DIARY);

  const getFriends = () => store.read("friends", SAMPLE_FRIENDS).map(normalizeFriend);
  const addFriendByCode = code => {
    const friend = findFriend(code);
    if (!friend) return { ok: false, reason: "not_found" };
    if (friend.friend_code === friendCode(getProfile().friend_code)) return { ok: false, reason: "self", friend };
    const friends = getFriends();
    if (friends.some(row => isSameFriend(row, friend))) return { ok: false, reason: "exists", friend, friends };
    return { ok: true, friend, friends: save("friends", [...friends, friend]) };
  };

  const getWorkoutProgress = () => normalizeProgress(store.read("workout_progress", EMPTY_PROGRESS));
  const addWorkoutCalories = calories => {
    const current = getWorkoutProgress();
    const next = addCalories(current, calories, now());
    return next === current ? current : save("workout_progress", next);
  };

  /** 프로필만으로 찾은 가장 좋은 추천 하나. */
  const getQuickRecommendation = async (profile, availableMinutes = 60) => {
    const { province, district, transport, max_travel_minutes, preferred_sports } = profile;
    const rows = await recommend({
      province, district, transport, max_travel_minutes,
      sport: preferred_sports?.[0] || "running",
      available_minutes: availableMinutes,
    });
    return rows[0];
  };

  return {
    SPORT_META: SPORTS,
    TRANSPORT_META: TRANSPORTS,
    MOOD_META: MOODS,
    getProfile, saveProfile,
    getMate, saveMate,
    getTalks, addTalk,
    getDiary,
    getFriends, lookupFriendByCode: findFriend, addFriendByCode,
    getWorkoutProgress, addWorkoutCalories,
    recommend, getQuickRecommendation,
  };
};
