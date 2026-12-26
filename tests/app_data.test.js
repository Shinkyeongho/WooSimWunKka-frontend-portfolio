/** 정리한 데이터 출입구가 원본 api.js와 같은 값을 돌려주고 같은 글자를 저장하는지 확인한다. */
import assert from "node:assert/strict";
import test from "node:test";

import { createAppData } from "../src/data/app_data.js";
import { browserStore } from "../src/data/browser_store.js";
import { rankSamples } from "../src/data/sample_recommend.js";
import { combinations, fakeStorage } from "./fakes.js";
import { originalApi } from "./original/load.js";

const now = () => new Date(Date.UTC(2026, 8, 18, 3, 4, 5));

const both = ({ rows, isGuest } = {}) => {
  const storages = [fakeStorage(rows), fakeStorage(rows)];
  return {
    storages,
    original: originalApi({ storage: storages[0], isGuest, now }),
    current: createAppData({ store: browserStore(storages[1], { isGuest }), now }),
  };
};

/** 같은 순서로 부르고, 부를 때마다 결과와 저장된 글자를 비교한다. */
const assertSame = (calls, options) => {
  const { storages, original, current } = both(options);
  for (const [name, ...args] of calls) {
    const label = `${name}(${JSON.stringify(args)})`;
    assert.deepEqual(current[name](...args), original[name](...args), label);
    assert.deepEqual(storages[1].rows, storages[0].rows, `${label} 저장`);
  }
};

const READS = [["getProfile"], ["getMate"], ["getTalks"], ["getDiary"], ["getFriends"], ["getWorkoutProgress"]];

const PROFILES = [
  {}, null,
  { nickname: "달리는감자", preferred_sports: ["hyrox", "cycling"], max_travel_minutes: "35", avatar_gender: "female", mood: "tired" },
  { preferred_sports: [], max_travel_minutes: 0, avatar_gender: "robot", mood: "constructor", mood_note: "" },
  { preferred_sports: "running", max_travel_minutes: "많이", mood_note: "가".repeat(60), extra: { kept: true } },
  { friend_code: " usim-m520 " },
];
const MATES = [{}, null, { type: "robot", style: "street", room: "night", name: "이름이 열여섯 글자를 넘으면 자른다" }, { type: "cat", style: 3, room: null, name: "" }];
const CODES = ["USIM-M520", " usim-seon ", "usim-seon", "USIM-7K29", "NO-SUCH", "", null, undefined, 7];
const CALORIES = [320, "150", 0.4, 0.5, 0, -20, "많이", null, undefined, 1200.6];

test("이름표가 같다", () => {
  const { original, current } = both();
  for (const name of ["SPORT_META", "TRANSPORT_META", "MOOD_META"]) assert.deepEqual(current[name], original[name]);
  assert.deepEqual(Object.keys(current).sort(), Object.keys(original).sort());
});

for (const isGuest of [false, true]) {
  const who = isGuest ? "게스트" : "회원";
  test(`${who}: 저장한 것이 없을 때 읽기`, () => assertSame(READS, { isGuest }));
  test(`${who}: 프로필과 메이트 저장`, () => assertSame([
    ...PROFILES.flatMap(profile => [["saveProfile", profile], ["getProfile"]]),
    ...MATES.flatMap(mate => [["saveMate", mate], ["getMate"]]),
  ], { isGuest }));
  test(`${who}: 친구 찾기와 추가`, () => assertSame([
    ...CODES.flatMap(code => [["lookupFriendByCode", code], ["addFriendByCode", code], ["getFriends"]]),
    // 내 친구 코드를 바꾸면 "나 자신"으로 보는 코드도 바뀐다.
    ["saveProfile", { friend_code: " usim-hane " }], ["addFriendByCode", "USIM-HANE"], ["addFriendByCode", "USIM-7K29"],
  ], { isGuest }));
  test(`${who}: 한마디와 운동 기록`, () => assertSame([
    ...Array.from({ length: 14 }, (_, index) => ["addTalk", `${index}번째 한마디`, "우심이"]),
    ...CALORIES.flatMap(calories => [["addWorkoutCalories", calories], ["getWorkoutProgress"]]),
    ...Array.from({ length: 32 }, (_, index) => ["addWorkoutCalories", index + 1]),
  ], { isGuest }));
}

test("코드가 달라도 이름이 같으면 이미 있는 친구로 본다", () => {
  const rows = { "usimunkka.v1.friends": JSON.stringify([{ friend_code: "USIM-0000", nickname: "서연" }]) };
  assertSame([["addFriendByCode", "USIM-SEON"], ["getFriends"]], { rows });
});

test("저장된 값이 깨졌거나 빠진 것이 있을 때", () => {
  const names = ["profile", "mate", "friends", "workout_progress", "talks", "diary"];
  const saved = value => Object.fromEntries(names.map(name => [`usimunkka.v1.${name}`, value]));
  assertSame(READS, { rows: saved("{깨진 값") });
  assertSame(READS, { rows: saved("") });
  assertSame(READS, { rows: {
    "usimunkka.v1.friends": JSON.stringify([{ nickname: "민수" }, { friend_code: "usim-j380", nickname: "다른 이름", pose: "run" }, { nickname: "처음 보는 친구", sport: "hyrox", mood: "none" }, {}, null]),
    "usimunkka.v1.workout_progress": JSON.stringify({ total_calories: -5, entries: "없음" }),
    "usimunkka.v1.profile": JSON.stringify({ preferred_sports: ["hyrox"] }),
  } });
});

test("저장소를 읽을 수 없으면 기본값을 쓴다", () => {
  const blocked = { getItem() { throw new Error("막힘"); }, setItem() { throw new Error("막힘"); } };
  const original = originalApi({ storage: blocked, now });
  const current = createAppData({ store: browserStore(blocked), now });
  for (const [name] of READS) assert.deepEqual(current[name](), original[name]());
  assert.throws(() => original.saveProfile({}), /막힘/);
  assert.throws(() => current.saveProfile({}), /막힘/);
});

test("예시 추천의 점수와 순서가 같다", async () => {
  const { original } = both();
  const conditions = combinations({
    sport: ["running", "cycling", "crossfit", "hyrox", "fitness", "swimming", ""],
    max_travel_minutes: [undefined, 0, 5, 12, "18", 40],
    available_minutes: [undefined, 20, "90"],
    province: ["서울특별시"], district: ["관악구"], transport: ["walk"],
  });
  const expected = await Promise.all(conditions.map(row => original.recommend(row)));
  conditions.forEach((row, index) => assert.deepEqual(rankSamples(row), expected[index], JSON.stringify(row)));
});

test("프로필만으로 찾는 추천이 같다", async () => {
  const { original, current } = both();
  const rows = [{}, { preferred_sports: ["fitness"], max_travel_minutes: 15 }, { preferred_sports: [] }];
  await Promise.all(rows.map(async profile => {
    assert.deepEqual(await current.getQuickRecommendation(profile), await original.getQuickRecommendation(profile));
    assert.deepEqual(await current.getQuickRecommendation(profile, 90), await original.getQuickRecommendation(profile, 90));
  }));
});
