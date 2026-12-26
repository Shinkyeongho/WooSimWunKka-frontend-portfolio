"""
[출처: 본인 작성] 프로필 지역 기반 추천 범위와 Django 테스트 발췌
개인 작업 버전: usimunkka_profile_region_patch (2026.09.14)
팀 최종 저장소의 frontend/profile_demo.py, frontend/test_profile_region.py와
바이트 단위로 같은 파일이다.

무엇을 지키려 했나: 추천 범위(지역·나이대)는 브라우저가 보낸 값이 아니라
서버 세션에 저장된 프로필로 정한다. 요청 본문에 다른 city/age_group을 넣어도
결과가 바뀌지 않아야 하고, 이 조건을 Django 테스트 15개로 확인했다.

재검증(2026-12-21, 로컬): 작성 시점(09.14)의 프로필 입력 폼과 함께 실행하면
15개 모두 통과한다. 팀 최종본에서는 프로필 입력 폼(ProfileStartForm)의 나이대 값과
지역 검사 규칙이 바뀌었고 테스트는 함께 갱신되지 않아 15개 중 9개가 실패한다.
2026-12-26에 데모 데이터와 테스트를 지금의 폼에 맞춰 15개가 모두 통과한다(snippets/README.md의 3번).
아래는 고치기 전의 모습이다.
이 데모 API는 최종 서비스 화면에서 호출하지 않는다.

이 API는 화면 검증용 MOCK이며 DEBUG=False에서는 404를 돌려준다.
실제 추천 점수 계산과 DB 조회는 팀 백엔드 담당이다.
"""

# ---- frontend/profile_demo.py (발췌) ----
PROFILE_SESSION_KEY = "usimunkka_profile"


def get_saved_profile(request):
    """세션 프로필을 다시 검사해 유효한 세 필드만 돌려줍니다."""
    raw = request.session.get(PROFILE_SESSION_KEY)
    if not isinstance(raw, dict):
        return None
    form = ProfileStartForm(raw)
    return dict(form.cleaned_data) if form.is_valid() else None


@never_cache
@require_POST
def demo_recommendations(request):
    # 실서비스로 오인하지 않도록 DEBUG=False에서는 비활성화합니다.
    if not settings.DEBUG:
        return JsonResponse(
            {"error": "개발용 추천 API는 운영 환경에서 사용할 수 없습니다."},
            status=404,
        )

    profile = get_saved_profile(request)
    if profile is None:
        return JsonResponse(
            {"error": "프로필을 먼저 입력하거나 다시 저장해주세요."},
            status=401,
        )

    try:
        if request.content_type != "application/json":
            raise ValueError("JSON 형식으로 요청해주세요.")
        if len(request.body) > 8192:
            raise ValueError("요청 내용이 너무 큽니다.")
        data = json.loads(request.body.decode("utf-8"))
        conditions = validate_conditions(data)
    except (ValueError, UnicodeDecodeError) as exc:
        return JsonResponse({"error": str(exc)}, status=400)

    # 핵심: 브라우저가 보낸 city/age_group/nickname은 추천 기준으로 쓰지 않습니다.
    # 서버 세션에 저장된 사용자 프로필을 기준으로 필터링합니다.
    recommendations = select_demo_facilities(profile, conditions["sports"])
    # ... 응답 구성 생략 ...


# ---- frontend/test_profile_region.py (발췌) ----
@override_settings(DEBUG=True)
class ProfileRegionTests(TestCase):
    def test_no_profile_requires_profile(self):
        self.assertEqual(self.post_demo().status_code, 401)

    def test_request_cannot_override_session_city_or_age(self):
        self.save_profile()
        data = self.post_demo(city="부산광역시", age_group="60_plus").json()
        self.assertEqual(data["applied_profile"]["city"], "서울특별시")
        self.assertEqual(data["applied_profile"]["age_group"], "20s")
        self.assertNotIn(105, [row["facility_id"] for row in data["recommendations"]])

    def test_unknown_city_does_not_fall_back_to_another_city(self):
        self.save_profile("강원특별자치도 속초시")
        self.assertEqual(self.post_demo().json()["recommendations"], [])

    def test_no_invented_score_or_minutes(self):
        # MOCK 단계에서는 계산하지 않은 점수·시간을 지어내지 않는다.
        self.save_profile()
        rows = self.post_demo().json()["recommendations"]
        self.assertTrue(all(
            row["score"] is None
            and row["travel_minutes"] is None
            and row["exercise_minutes"] is None
            and row["status"] == "CHECK_REQUIRED"
            for row in rows
        ))

    def test_csrf_is_not_disabled(self):
        csrf_client = Client(enforce_csrf_checks=True)
        response = csrf_client.post(
            reverse("profile_demo_recommendations"),
            "{}",
            content_type="application/json",
        )
        self.assertEqual(response.status_code, 403)

    @override_settings(DEBUG=False)
    def test_demo_api_is_disabled_in_production(self):
        self.save_profile()
        self.assertEqual(self.post_demo().status_code, 404)

    # ... save_profile / post_demo 도우미와 나머지 테스트 9개 생략(전체 15개) ...
