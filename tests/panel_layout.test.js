/** 대화창의 자리가 원본 positionNpcLayout과 같은지 확인한다. */
import assert from "node:assert/strict";
import test from "node:test";

import { panelStyle, placePanel } from "../src/coach/panel_layout.js";
import { combinations, fakeCoach, fakeView, noStyle } from "./fakes.js";
import { originalPlacePanel } from "./original/load.js";

const styleAfter = (place, coach, view) => {
  place(coach, view);
  return coach.panel.style;
};

test("창 크기와 캐릭터 자리를 바꿔 가며 원본과 비교한다", () => {
  const screens = combinations({
    width: Array.from({ length: 113 }, (_, index) => 320 + index * 20),
    height: [480, 700, 768, 800, 900, 1080, 1440],
    scrollbar: [0, 15],
    shellWidth: [0.6, 0.835, 0.98],
    launcherFromBottom: [20, 176.5, 1000],
  });
  for (const screen of screens) {
    const view = fakeView(screen);
    const place = {
      shellRight: screen.width * screen.shellWidth,
      launcherTop: Math.max(100.4, screen.height - screen.launcherFromBottom),
    };
    const [current, original] = [placePanel, originalPlacePanel].map(run => styleAfter(run, fakeCoach(place), view));
    assert.deepEqual(current, original, JSON.stringify(screen));
  }
  assert.equal(screens.length, 14238);
});

test("스크롤바를 뺀 폭을 알 수 없으면 창의 폭을 쓴다", () => {
  const place = { shellRight: 1100, launcherTop: 700 };
  const view = { innerWidth: 1600, innerHeight: 900, document: { documentElement: { clientWidth: 0 } } };
  assert.deepEqual(styleAfter(placePanel, fakeCoach(place), view), styleAfter(originalPlacePanel, fakeCoach(place), view));
});

test("닫혀 있거나 메인 화면 틀이 없으면 옮기지 않는다", () => {
  const view = fakeView({ width: 1600, height: 900 });
  assert.deepEqual(styleAfter(placePanel, fakeCoach({ shellRight: 1100, launcherTop: 700, hidden: true }), view), noStyle());
  assert.deepEqual(styleAfter(placePanel, { ...fakeCoach({ launcherTop: 700 }), shell: null }, view), noStyle());
});

test("넓은 화면에서 연 뒤 창을 좁히면 계산해 둔 크기가 남지 않는다", () => {
  const coach = fakeCoach({ shellRight: 2005, launcherTop: 850 });
  assert.equal(styleAfter(placePanel, coach, fakeView({ width: 2560, height: 1000 })).width, "551px");
  assert.deepEqual(styleAfter(placePanel, coach, fakeView({ width: 500, height: 1000 })), noStyle());
});

test("넓은 화면에서는 메인 화면과 스크롤바 사이를 모두 쓴다", () => {
  const style = panelStyle({ shellRight: 1200, launcherTop: 740, contentWidth: 1585, windowWidth: 1600, windowHeight: 900 });
  assert.equal(style.left, "1203px");
  assert.equal(style.width, "381px");
});
