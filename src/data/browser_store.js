/**
 * 브라우저 저장소(localStorage)에 JSON으로 읽고 쓰는 저장 위치.
 *
 * 저장 위치가 갖출 것은 두 가지다. 같은 모양으로 만들면 다른 저장 위치로 바꿔 끼울 수 있다.
 *   read(name, fallback)  저장된 값. 없으면 fallback의 복사본
 *   write(name, value)    저장
 */

const NAMESPACES = { member: "usimunkka.v1", guest: "usimunkka.guest" };

const copyOf = value => JSON.parse(JSON.stringify(value));

export const browserStore = (storage, { isGuest = false } = {}) => {
  // 회원과 게스트가 같은 브라우저를 써도 저장한 값이 섞이지 않게 이름을 나눈다.
  // 섞임을 막는 장치일 뿐이고, 누가 무엇을 볼 수 있는지는 서버 세션이 정한다.
  const keyOf = name => `${isGuest ? NAMESPACES.guest : NAMESPACES.member}.${name}`;

  return {
    /** 저장한 값이 깨졌거나 저장소를 쓸 수 없어도 기본값의 복사본을 돌려준다(기본값이 함께 바뀌지 않게). */
    read(name, fallback) {
      try {
        const raw = storage.getItem(keyOf(name));
        return raw ? JSON.parse(raw) : copyOf(fallback);
      } catch (_) {
        return copyOf(fallback);
      }
    },
    write(name, value) {
      storage.setItem(keyOf(name), JSON.stringify(value));
    },
  };
};
