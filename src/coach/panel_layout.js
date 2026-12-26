/**
 * AI 코치 대화창의 자리. 메인 화면 틀의 오른쪽과 스크롤바 사이에 남는 폭에 맞춘다.
 *
 * 자리를 계산하는 함수(panelStyle)는 숫자만 받는다. 그래서 브라우저 없이도 확인할 수 있다.
 * 화면에서 값을 재고 자리를 옮기는 일은 placePanel이 한다.
 */

const NARROW_WINDOW = 900;
const SHELL_GAP = 3;
const SCROLLBAR_GAP = 1;
const CHARACTER_GAP = 16;
const MIN_WIDTH = 230;
const MIN_HEIGHT = 300;
const TOP_MARGIN = 12;
const WANTED_HEIGHT = { min: 372, max: 410, ofWindow: 0.5 };

// 좁은 화면은 CSS에 적어 둔 자리(오른쪽 고정)를 쓴다. 넓은 화면에서 계산해 둔 크기도 함께 지운다.
const CSS_PLACE = { left: "", right: "", top: "", bottom: "", width: "", maxWidth: "", height: "" };
// 옆에 남는 폭이 모자라면 정해진 폭으로 오른쪽에 붙인다.
const RIGHT_EDGE = { left: "auto", right: "8px", width: "278px", maxWidth: "calc(100vw - 16px)" };

const px = value => `${value}px`;

const horizontal = (shellRight, contentWidth) => {
  const left = Math.round(shellRight + SHELL_GAP);
  const width = Math.max(0, Math.round(contentWidth - SCROLLBAR_GAP) - left);
  return width < MIN_WIDTH ? RIGHT_EDGE : { left: px(left), right: "auto", width: px(width), maxWidth: "none" };
};

/** 캐릭터 머리를 가리지 않는 선에서 위쪽 공간을 쓴다. */
const vertical = (launcherTop, windowHeight) => {
  const { min, max, ofWindow } = WANTED_HEIGHT;
  const wanted = Math.min(max, Math.max(min, Math.round(windowHeight * ofWindow)));
  const bottom = Math.round(launcherTop - CHARACTER_GAP);
  const top = Math.max(TOP_MARGIN, bottom - wanted);
  return { height: px(Math.max(MIN_HEIGHT, bottom - top)), top: px(top), bottom: "auto" };
};

/**
 * 대화창에 넣을 스타일.
 * contentWidth는 세로 스크롤바를 뺀 폭, windowWidth와 windowHeight는 창의 크기.
 */
export const panelStyle = ({ shellRight, launcherTop, contentWidth, windowWidth, windowHeight }) =>
  windowWidth <= NARROW_WINDOW
    ? CSS_PLACE
    : { ...horizontal(shellRight, contentWidth), ...vertical(launcherTop, windowHeight) };

export const placePanel = ({ panel, shell, launcher }, view = window) => {
  if (panel.hidden || !shell) return;
  Object.assign(panel.style, panelStyle({
    shellRight: shell.getBoundingClientRect().right,
    launcherTop: launcher.getBoundingClientRect().top,
    contentWidth: view.document.documentElement.clientWidth || view.innerWidth,
    windowWidth: view.innerWidth,
    windowHeight: view.innerHeight,
  }));
};
