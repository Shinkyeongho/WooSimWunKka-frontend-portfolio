/** 친구 코드로 찾기와, 저장된 친구 정보의 빈 값 채우기. */
import { currentSport, currentSports, isMood } from "./labels.js";
import { FRIEND_DIRECTORY } from "./samples.js";

/** 앞뒤 빈칸과 대소문자를 맞춘 친구 코드. */
export const friendCode = value => String(value || "").trim().toUpperCase();

const inDirectory = code => FRIEND_DIRECTORY.find(row => friendCode(row.friend_code) === friendCode(code));

/** 빠진 값은 같은 코드, 없으면 같은 이름의 예시로 채운다. */
export const normalizeFriend = value => {
  const base = inDirectory(value?.friend_code)
    || FRIEND_DIRECTORY.find(row => row.nickname === value?.nickname)
    || {};
  return {
    ...base,
    ...value,
    friend_code: friendCode(value?.friend_code || base.friend_code),
    preferred_sports: currentSports(value?.preferred_sports)
      || base.preferred_sports
      || [currentSport(value?.sport || base.sport || "running")],
    mood: isMood(value?.mood) ? value.mood : (base.mood || "ready"),
    pose: value?.pose || base.pose || "main",
  };
};

export const findFriend = code => {
  const row = inDirectory(code);
  return row ? normalizeFriend(row) : null;
};

/** 코드나 이름이 같으면 같은 친구로 본다. */
export const isSameFriend = (a, b) => friendCode(a.friend_code) === friendCode(b.friend_code) || a.nickname === b.nickname;
