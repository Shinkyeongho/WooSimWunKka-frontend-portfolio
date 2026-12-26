/** 저장된 프로필과 운동 메이트에서 빠지거나 잘못된 값을 기본값으로 채운다. */
import { currentSports, isMood } from "./labels.js";
import { SAMPLE_MATE, SAMPLE_PROFILE } from "./samples.js";

const MOOD_NOTE_LENGTH = 40;
const MATE_NAME_LENGTH = 16;
const GENDERS = ["female", "male"];
const MATE_CHOICES = {
  type: ["human", "robot", "hybrid"],
  style: ["performance", "street", "minimal"],
  room: ["track", "night", "lime"],
};

const oneOf = (choices, value, fallback) => choices.includes(value) ? value : fallback;

export const normalizeProfile = value => ({
  ...SAMPLE_PROFILE,
  ...value,
  preferred_sports: currentSports(value?.preferred_sports) || SAMPLE_PROFILE.preferred_sports,
  max_travel_minutes: Number(value?.max_travel_minutes || SAMPLE_PROFILE.max_travel_minutes),
  avatar_gender: oneOf(GENDERS, value?.avatar_gender, SAMPLE_PROFILE.avatar_gender),
  mood: isMood(value?.mood) ? value.mood : SAMPLE_PROFILE.mood,
  mood_note: String(value?.mood_note || SAMPLE_PROFILE.mood_note).slice(0, MOOD_NOTE_LENGTH),
});

export const normalizeMate = value => ({
  ...SAMPLE_MATE,
  ...value,
  type: oneOf(MATE_CHOICES.type, value?.type, SAMPLE_MATE.type),
  style: oneOf(MATE_CHOICES.style, value?.style, SAMPLE_MATE.style),
  room: oneOf(MATE_CHOICES.room, value?.room, SAMPLE_MATE.room),
  name: String(value?.name || SAMPLE_MATE.name).slice(0, MATE_NAME_LENGTH),
});
