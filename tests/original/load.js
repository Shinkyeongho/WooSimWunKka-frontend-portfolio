/** 정리하기 전의 코드를 그대로 불러온다. 정리한 코드와 같은 입력을 넣어 결과를 비교하려고 쓴다. */
import { readFileSync } from "node:fs";

const read = path => readFileSync(new URL(path, import.meta.url), "utf8");

/** 원본 api.js. window.USIMUNKKA에 넣어 둔 함수 묶음을 돌려준다. */
export const originalApi = ({ storage, isGuest = false, now }) => {
  const window = {};
  const document = { body: { dataset: { isGuest: isGuest ? "1" : "0" } } };
  // 원본은 new Date()를 직접 부르므로 정해진 시각을 돌려주는 Date를 넣는다.
  const Clock = now ? function () { return now(); } : Date;
  new Function("window", "document", "localStorage", "Date", read("./api.js"))(window, document, storage, Clock);
  return window.USIMUNKKA;
};

/** 원본 chatbot.js 발췌에 있는 positionNpcLayout. */
export const originalPlacePanel = ({ panel, shell, launcher }, view) => {
  const excerpt = read("../../snippets/chatbot-ui-excerpt.js");
  const code = excerpt.match(/const positionNpcLayout = \(\) => \{[\s\S]*?\n {2}\};/)[0];
  const dock = { dataset: {} };
  new Function("panel", "shell", "launcher", "dock", "window", "document", `${code}\npositionNpcLayout();`)(
    panel, shell, launcher, dock, view, view.document,
  );
};
