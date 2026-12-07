# VERNY 웹사이트 TASKS — 클로드 코드 작업 허브

최종 갱신: 2026-12-03
저장소: `heegeun84-ai/verny-1` · 정식 도메인 https://www.verny.co.kr

원본 진행표는 구글 시트 **`VERNY_AI_작업허브`** (ID `1XHFu0yN1tVCgzqCBkoEp9RJIMPc8KTTZt1w5ZV77Jhs`)다.

| 탭 | 내용 | 이 파일과의 관계 |
|---|---|---|
| `1_전체_진행현황` | 인스타·마케팅 소재·웹사이트 전체 상태 | §2 완료 / §4 대기를 대조 |
| `2_이미지·영상_프롬프트` | 인스타 6분할·릴스·기프트/4컬러 룩북 생성 프롬프트 | §5 콘텐츠 대기 |
| `3_웹사이트_요청` | 클로드 코드가 처리할 요청 원문 | §3 진행 중 |

시트가 갱신되면 이 파일도 함께 갱신한다. 시트는 커넥터에서 `canEdit=false`라 직접 수정할 수 없으므로, 상태 변경이 필요하면 작업 결과와 함께 사용자에게 요청한다.

---

## 1. 작업 규칙 (매번 확인)

- **작업 전 시트부터 읽는다.** 담당이 "클로드 코드"이고 상태가 `대기`·`예정`인 행을 확인한다 (`CLAUDE.md`, `AGENTS.md`).
- **공개 금지 정보**: 휴대폰 번호, 대표 실명, 폐쇄몰·대량 단가표. 오프라인 입점처 상호는 별표로 마스킹한다 (`components/Partnership.tsx` — 「포*가먼트」).
- **문구·링크는 단일 소스에서만 고친다**: 연락처·인스타 `data/social.ts`, 스토어 URL `data/shop.ts`, 도메인·사이트맵 `lib/site.ts`.
- **main 푸시는 곧 배포다.** 문구·디자인 최종안은 사용자 확인 후 반영하고, 여러 파일에 걸친 변경은 브랜치 → PR로 올려 리뷰를 받는다.
- 작업 후에는 `npm run build`를 통과시키고, 화면 변경이 있으면 섹션 캡처를 남긴다(§6).

---

## 2. 완료 (2026-12-03 기준)

| 작업 | 근거 | 비고 |
|---|---|---|
| 직군·상황별 NG 6컷 **Why VERNY** 섹션 신설 | `components/WhyVerny.tsx` (main `5ecc99e`) | 6개 카드 + 원형 발목 확대 인셋 |
| 히어로 바로 아래로 배치, 탄생 스토리·NG/OK 비교·셀프 체크·구매 CTA 구성 | main `923f72c` | 사이트 첫 화면에서 바로 노출 |
| 4컬러 표기 통일 — 블랙 · 다크네이비 · 차콜 · 브라운 / Black · Dark Navy · Charcoal · Brown | main `0010636`, `bd5a9df` | `app/layout.tsx`(메타·JSON-LD), `Showcase`, `SockDetail`, `Partnership`, `WhyVerny` 모두 일치. 브라운 누락 없음 |
| NG 원본 6컷 웹 최적화 | `public/lib/ng/` (1200×800 WebP, 합계 432KB) | 드라이브 원본과 픽셀 동일(리사이즈만) |
| B2B·답례품 문의 연결 | `components/SelfCheck.tsx` → Instagram DM · `#partnership` (스마트스토어 링크 제거) | `components/Partnership.tsx` 섹션으로 이동 |
| Why VERNY 카피에 4컬러·기프트 패키지 안내 추가 | `components/WhyVerny.tsx` | D2C→B2B 동선 |

### NG/OK 6쌍 파일 매핑 (2026-12-07 교체)

원본: 사용자 제공 ChatGPT 합성 이미지 6장(같은 인물·같은 자세 NG|OK 좌우 비교). 라벨 텍스트를 인페인팅으로 지우고 좌우 분할(각 1122×694).
사이트: `public/lib/ng/{key}-ng.webp` · `{key}-ok.webp` (비교 슬라이더) + 크롭 파생본. 이전 드라이브 NG 6컷 파생 파일은 삭제.

| 타일 (`.ng-bento`) | 직군 | NG 타일 파일 | 비교 슬라이더 | 룩북 OK 4:5 |
|---|---|---|---|---|
| 와이드 2×2 + 발목 인셋 | 수입차 딜러 | `dealer-ng.webp`, `dealer-ankle.webp` | `dealer-ng/ok` | `dealer-ok-45` |
| 세로 1×2 | 의사 | `doctor-portrait.webp` | `doctor-ng/ok` | `doctor-ok-45` |
| 1×1 발목 접사 | 회계사 · 세무사 | `tax-macro.webp` | `tax-ng/ok` | `tax-ok-45` |
| 와이드 2×1 하체 | 임원 · PB | `executive-wide.webp` | `executive-ng/ok` | `executive-ok-45` |
| 1×1 발목 접사 | 변호사 | `lawyer-macro.webp` | `lawyer-ng/ok` | `lawyer-ok-45` |
| 와이드 2×1 전경 | 보험설계사 · 영업직 | `sales-ng.webp` (`sales-ankle.webp` 예비) | `sales-ng/ok` | `sales-ok-45` |

- "같은 사람, 같은 자세, 다른 인상" 비교는 `components/NgOkCompare.tsx`(직군 탭 + 드래그/레인지 슬라이더)로 교체.
- 룩북 `LOOKBOOK`은 OK 6컷을 열마다 2장씩 분산 배치(CSS columns), 오래된 4컷(sa4·post5·new9·a2) 제외 → 18컷.
- 표시광고 리스크: AI 연출 이미지이므로 슬라이더 하단에 "연출 이미지" 표기. 실촬영 확보 시 교체(`docs/PHOTO_BRIEF.md`).
- **혼주석 NG/OK (이미지 대기)** — 코드 자리 완료. `public/lib/ng/wedding-{ng,ok,ankle}.webp`가 생기면 모자이크 전폭 타일·비교 탭 자동 노출. 프롬프트·변환 절차: `docs/PHOTO_BRIEF.md` 하단, `scripts/ng-pair.py`.

---

## 3. 지금 할 일 (P0 — 이번 주)

- [ ] **시트 상태 정리 요청** — `1_전체_진행현황` 9행(웹사이트 NG 6컷 + 4컬러) `예정` → `완료`, `3_웹사이트_요청` 1번 `대기` → `완료`. 커넥터 편집 불가라 사용자에게 요청한다.
- [ ] **모바일 실기기 확인** — 390px에서 §2 섹션을 확인한다. 현재 확인된 것: 카드 1열, 비교 이미지 2열 유지, "OK · VERNY 장목 드레스 삭스" 라벨이 두 줄로 감김(가독성 문제는 없음).
- [ ] **인스타 6분할 재제작본 반영 여부 결정** — 시트 `1_전체_진행현황` 5행(챗GPT, 3:4 모바일 그리드). 사이트는 `Instagram` 페이지와 `data/social.ts` 링크만 연결되어 있어, 재제작본이 나와도 사이트 코드 수정은 필요 없다. 게시 후 프로필 링크만 확인.

## 4. 다음 (P1 — 디자인 승인 후)

- [ ] **`Why VERNY` 내비 노출** — `components/SideNav.tsx`의 `LINKS`는 `01 Home ~ 07 Partnership` 7개다. `#why` 앵커를 넣으려면 번호 재정렬과 모바일 드로어 확인이 필요해 디자인 승인 후 진행한다.
- [ ] **비교 표 열 머리글** — `WhyVerny.tsx`의 `COMPARE` 표는 `길이/밀착/인상` 행만 있고 열 제목(일반 / VERNY)이 없다. 이미지 라벨(NG·OK)로 유추되지만, 스크린리더·모바일 가독성을 위해 열 머리글 행을 추가하는 편이 좋다.
- ~~제품 딥링크~~ — 취소. 스마트스토어는 폐쇄몰로 운영하므로 사이트에서 링크하지 않는다(2026-12-03 결정). 구매 문의는 Instagram DM으로 받는다.
- [ ] **페이지별 OG 이미지** — 루트만 `hero-ad.jpg`를 쓰고 `/socks`·`/story`·`/lookbook`·`/instagram`은 타이틀만 있다(`app/*/page.tsx`의 `metadata`). 페이지 대표 컷으로 OG를 채운다.
- [ ] **NG 섹션 성능 점검** — 섹션은 첫 화면 아래라 `next/image` 기본 지연 로딩을 유지한다. 발목 인셋 `sizes="140px"`가 실제 표시 크기와 맞는지 Lighthouse로 확인.

## 5. 콘텐츠·자료 대기 (P2)

- [ ] **B2B 문의 폼** — 현재는 인스타 DM(`ig.me/m/verny.official`)과 메일(`inc.betterus@gmail.com`)뿐이다. 스팸 대비(허니팟·레이트리밋)를 포함한 간단한 문의 폼을 `/api/order` 패턴으로 붙일 수 있다.
- [ ] **입점 매장 사진** — `incoming/stores/`가 비어 있다. 4색 단품·기프트 세트 진열 컷을 받으면 `Partnership`의 `Stockists` 영역을 확장한다(상호 마스킹).
- [ ] **브라운 제품 컷 · 패키지 컷** — `incoming/brown/`, `incoming/package/` 대기. 받으면 `public/lib/*`로 WebP 변환 후 `data/lookbook.ts`에 추가.
- [ ] **인스타 상단 고정 3종** — 시트 `2_이미지·영상_프롬프트`의 릴스(8초)·기프트/B2B·4컬러 룩북 프롬프트로 제작.
- [ ] **히어로 영상 용량** — `public/hero-ad.mp4` 6.8MB. 모바일 LCP를 위해 포스터 선로딩은 유지하고, 필요하면 저해상도 소스를 추가한다.
- [ ] **`/dash` 주문 관리 화면 QA** — 주문 접수(`/api/order`) → 시트·Supabase 기록 → 대시보드 표시까지 한 번 더 확인.

## 6. 검증 절차

```bash
npm install
npm run build          # 통과 확인 (Next 16.2.4, 16개 페이지)
npx next start -p 3100 # 프로덕션 프리뷰
```

- 확인 URL: `http://localhost:3100/#why` → 배포 후 `https://www.verny.co.kr/#why`
- 데스크톱 1440px·모바일 390px 두 폭에서 `#why` 섹션을 캡처해 카드 6개·발목 인셋·비교 표·셀프 체크가 모두 보이는지 확인한다.
- 변경 파일이 이미지면 원본 대비 크롭·색이 틀어지지 않았는지 함께 본다.
