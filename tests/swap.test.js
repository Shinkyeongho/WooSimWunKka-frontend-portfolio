/** 저장 위치와 추천을 바꿔 끼워도 화면이 부르는 함수는 그대로인지 확인한다. */
import assert from "node:assert/strict";
import test from "node:test";

import { createAppData } from "../src/data/app_data.js";
import { browserStore } from "../src/data/browser_store.js";
import { fakeStorage } from "./fakes.js";

const memoryStore = () => {
  const values = new Map();
  return { read: (name, fallback) => values.get(name) ?? fallback, write: (name, value) => values.set(name, value) };
};

test("저장 위치를 메모리로 바꾼다", () => {
  const data = createAppData({ store: memoryStore() });
  data.saveProfile({ nickname: "달리는감자" });
  data.addWorkoutCalories(300);
  assert.equal(data.getProfile().nickname, "달리는감자");
  assert.equal(data.getWorkoutProgress().total_calories, 300);
});

test("추천을 서버에 묻는 함수로 바꾼다", async () => {
  const asked = [];
  const askServer = async conditions => {
    asked.push(conditions);
    return [{ name: "서버가 찾은 시설", score: 77 }];
  };
  const data = createAppData({ store: memoryStore(), recommend: askServer });
  const best = await data.getQuickRecommendation({ ...data.getProfile(), preferred_sports: ["cycling"] }, 45);
  assert.equal(best.name, "서버가 찾은 시설");
  assert.equal(asked.length, 1);
  assert.equal(asked[0].sport, "cycling");
  assert.equal(asked[0].available_minutes, 45);
});

test("회원과 게스트가 저장한 값이 섞이지 않는다", () => {
  const storage = fakeStorage();
  const member = createAppData({ store: browserStore(storage) });
  const guest = createAppData({ store: browserStore(storage, { isGuest: true }) });
  member.saveProfile({ nickname: "회원" });
  guest.saveProfile({ nickname: "게스트" });
  assert.equal(member.getProfile().nickname, "회원");
  assert.equal(guest.getProfile().nickname, "게스트");
});

test("돌려받은 값을 고쳐도 예시 값은 바뀌지 않는다", () => {
  const data = createAppData({ store: browserStore(fakeStorage()) });
  data.getTalks().push({ text: "추가" });
  data.getFriends()[0].nickname = "바뀐 이름";
  assert.equal(data.getTalks().length, 3);
  assert.equal(data.getFriends()[0].nickname, "민수");
});
