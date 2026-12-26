/*
 * [출처: 본인 작성] 프론트엔드 데이터 어댑터 api.js 발췌
 * 개인 작업 버전: usimunkka_v1_guest_full_access_v18 (2026.09.18)
 * 팀 최종 저장소의 frontend/static/assets/js/api.js와 바이트 단위로 같은 파일이다.
 *
 * 왜 만들었나: 백엔드 API가 완성되기 전에 화면 흐름을 먼저 검증해야 했다.
 * 화면 코드는 window.USIMUNKKA의 메서드만 부르고, 데이터가 어디서 오는지는 이 파일 안에 가둔다.
 * 그래서 API가 생기면 메서드 내부만 fetch 호출로 바꾸면 된다(교체 방법은 개인 버전의 BACKEND_HANDOFF.md에 적었다).
 * 최종본에서는 방 배치·운동량·친구가 실제로 서버 API로 옮겨졌다.
 *
 * 다시 정리한 코드는 src/data/에, 생략하지 않은 원본은 tests/original/api.js에 있다.
 *
 * 단독 실행용 모듈이 아니다. 샘플 데이터 목록(defaultProfile, friendDirectory 등)은 생략했다.
 */
(() => {
  // 회원과 게스트가 같은 브라우저를 써도 저장 데이터가 섞이지 않도록 키 이름공간을 나눈다(v18).
  // 보안 경계가 아니라 데이터 섞임 방지 장치이고, 실제 권한 구분은 서버 세션이 한다.
  const IS_GUEST = document.body?.dataset.isGuest === "1";
  const STORAGE_NAMESPACE = IS_GUEST ? "usimunkka.guest" : "usimunkka.v1";
  const KEYS = {
    profile: `${STORAGE_NAMESPACE}.profile`,
    talks: `${STORAGE_NAMESPACE}.talks`,
    diary: `${STORAGE_NAMESPACE}.diary`,
    friends: `${STORAGE_NAMESPACE}.friends`,
    mate: `${STORAGE_NAMESPACE}.mate`,
    workoutProgress: `${STORAGE_NAMESPACE}.workout_progress`,
  };

  // ... SPORT_META, MOOD_META, 샘플 데이터 생략 ...

  // 저장값이 깨졌거나 없으면 기본값의 복사본을 돌려준다(기본값 객체가 오염되지 않게).
  const read = (key, fallback) => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : JSON.parse(JSON.stringify(fallback));
    } catch (_) {
      return JSON.parse(JSON.stringify(fallback));
    }
  };

  const write = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  };

  // ... normalizeProfile / normalizeFriend 생략 ...

  window.USIMUNKKA = {
    SPORT_META,
    TRANSPORT_META,
    MOOD_META,
    // v1은 프론트 구조 검증용 localStorage 프로토타입입니다.
    // 실제 배포에서는 아래 메서드 내부를 기존 Backend API 호출로 교체합니다.
    getProfile() { return normalizeProfile(read(KEYS.profile, defaultProfile)); },
    saveProfile(profile) { return normalizeProfile(write(KEYS.profile, normalizeProfile(profile))); },
    getFriends() { return read(KEYS.friends, defaultFriends).map(normalizeFriend); },
    lookupFriendByCode(code) {
      const normalized = normalizeFriendCode(code);
      if (!normalized) return null;
      const row = friendDirectory.find(friend => normalizeFriendCode(friend.friend_code) === normalized);
      return row ? normalizeFriend(row) : null;
    },
    addFriendByCode(code) {
      const normalized = normalizeFriendCode(code);
      const candidate = this.lookupFriendByCode(normalized);
      if (!candidate) return { ok: false, reason: "not_found" };
      if (normalizeFriendCode(this.getProfile().friend_code) === normalized) {
        return { ok: false, reason: "self", friend: candidate };
      }
      const friends = this.getFriends();
      if (friends.some(friend => normalizeFriendCode(friend.friend_code) === normalized || friend.nickname === candidate.nickname)) {
        return { ok: false, reason: "exists", friend: candidate, friends };
      }
      const next = [...friends, candidate];
      write(KEYS.friends, next);
      return { ok: true, friend: candidate, friends: next };
    },
    // 운동 기록은 종목과 상관없이 칼로리 1개만 입력받는다(v9 상세 입력 → v10 단순화).
    addWorkoutCalories(calories) {
      const amount = Math.max(0, Math.round(Number(calories || 0)));
      const current = this.getWorkoutProgress();
      if (!amount) return current;
      const now = new Date();
      const next = {
        total_calories: current.total_calories + amount,
        entries: [
          {
            calories: amount,
            created_at: now.toISOString(),
            label: now.toLocaleDateString("ko-KR", { month: "2-digit", day: "2-digit" }),
          },
          ...current.entries,
        ].slice(0, 30),
      };
      return write(KEYS.workoutProgress, next);
    },
    // ... getTalks / getDiary / getMate / recommend(MOCK) 생략 ...
  };
})();
