# Product Requirements Document (PRD)

## 1. 문서 개요 (Overview)
- **프로젝트명:** [서비스/프로덕트 이름 입력]
- **작성일:** 2026-12-06
- **버전:** v1.0 (MVP 초안)
- **핵심 기술 스택:** Next.js (App Router), Tailwind CSS, Supabase (Auth, PostgreSQL, Storage, Edge Functions), PWA
- **에셋 제작 전략:** 이미지 생성 AI 기반 오리지널 캐릭터 제작 및 저작권 리스크 관리 파이프라인 적용

---

## 2. 프로젝트 배경 및 목표 (Background & Goals)
### 2.1 배경
- 별도의 네이티브 앱 개발 공수 없이 모바일 환경에서 앱과 유사한 사용자 경험(설치, 오프라인 캐싱, 빠른 로딩)을 제공하기 위해 PWA를 채택함.
- 핵심 비주얼 및 인터랙션 요소인 캐릭터 에셋을 이미지 생성 AI로 제작하여 초기 디자인 리소스를 절감하고, 자체 창작·가공 파이프라인을 통해 저작권 분쟁 리스크를 최소화함.

### 2.2 핵심 목표 (KPI)
1. **MVP 런칭 속도:** Next.js + Supabase 풀스택 구성으로 핵심 기능 빠른 배포.
2. **모바일 접근성:** PWA 홈 화면 설치 전환율 및 재방문율 확보.
3. **에셋 안정성 및 컴플라이언스:** 저작권 이슈 없는 오리지널 AI 캐릭터 에셋 파이프라인 구축 및 무중단 에셋 교체 지원.

---

## 3. 타겟 사용자 및 페르소나 (Target Audience)
- **주요 타겟:** 모바일 웹/앱 환경에서 캐릭터 기반 인터랙션(수집, 육성, 대화, 콘텐츠 소비 등)을 즐기는 사용자
- **핵심 니즈:**
  - 별도 스토어 다운로드 없이 즉시 실행 가능한 가벼운 서비스
  - 매력적이고 일관된 화풍의 오리지널 캐릭터 경험
  - 빠른 페이지 전환 및 끊김 없는 이미지 로딩

---

## 4. 기술 아키텍처 (Tech Architecture)
| 영역 | 기술 스택 | 주요 역할 |
| :--- | :--- | :--- |
| **Frontend** | Next.js (App Router), TypeScript | SSR/CSR 하이브리드 렌더링, 라우팅, API Route 처리 |
| **Styling** | Tailwind CSS | 모바일 퍼스트 반응형 UI, 디자인 토큰 및 다크모드 대응 |
| **PWA** | Web App Manifest, Service Worker | 홈 화면 설치(`manifest.json`), 정적/이미지 에셋 캐싱, 오프라인 폴백 |
| **Backend / DB** | Supabase (PostgreSQL) | 사용자 데이터, 캐릭터 메타데이터, 상태 관리, RLS 보안 정책 |
| **Auth** | Supabase Auth | 소셜 로그인(OAuth) 및 이메일 인증, 세션 관리 |
| **Storage** | Supabase Storage | AI 생성 캐릭터 원본, WebP/AVIF 최적화 이미지, 감정/포즈별 변형 에셋 |

---

## 5. 핵심 기능 요구사항 (Functional Requirements)

### 5.1 사용자 인증 및 계정 관리 (Auth)
- **FR-01:** 사용자는 소셜 로그인(Google, Kakao 등) 또는 이메일로 회원가입 및 로그인할 수 있어야 한다.
- **FR-02:** 모든 사용자 데이터는 Supabase RLS(Row Level Security)를 통해 본인만 조회/수정할 수 있도록 제한한다.

### 5.2 캐릭터 조회 및 인터랙션 (Core Feature)
- **FR-03:** 사용자는 보유하거나 활성화된 AI 캐릭터 목록과 상세 프로필(이름, 성격, 배경 스토리, 상태/표정 이미지)을 조회할 수 있어야 한다.
- **FR-04:** [핵심 서비스 기능 입력 — 예: 캐릭터와 대화하기 / 미션 수행 / 캐릭터 커스터마이징 등]
- **FR-05:** 캐릭터 이미지는 화면 크기와 네트워크 상태에 맞춰 최적화된 포맷(WebP/AVIF)으로 지연 없이 렌더링되어야 한다.

### 5.3 AI 캐릭터 에셋 및 저작권 관리 시스템 (Admin / Asset Pipeline)
- **FR-06:** 캐릭터 에셋은 Supabase Storage에 버전별(`v1`, `v2` 등)로 업로드하여 관리한다.
- **FR-07:** DB(`characters` / `character_assets` 테이블)에는 이미지 URL 외에 **프롬프트 이력, 사용된 AI 모델, 상업적 이용 라이선스 확인 여부, 인간 후편집(리터칭/합성) 내역, 검수 승인 상태(`draft`, `approved`, `archived`)**를 필수로 기록한다.
- **FR-08:** `approved` 상태의 캐릭터 에셋만 클라이언트 화면에 노출된다.

### 5.4 PWA 기능 (Progressive Web App)
- **FR-09:** 모바일 브라우저 접속 시 홈 화면 추가(Install Prompt) 안내 UI를 제공한다.
- **FR-10:** 앱 셸(App Shell)과 주요 캐릭터 이미지를 서비스 워커로 캐싱하며, 캐릭터 에셋 버전 업데이트 시 구버전 캐시를 자동 무효화한다.
- **FR-11:** 오프라인 상태 접속 시 전용 오프라인 안내 페이지를 표시한다.

---

## 6. 데이터 모델 초안 (Database Schema Draft)

### `profiles` (사용자 프로필)
- `id` (uuid, PK, `auth.users` 참조)
- `nickname` (text)
- `avatar_url` (text)
- `created_at` (timestamptz)

### `characters` (캐릭터 마스터)
- `id` (uuid, PK)
- `name` (text, 캐릭터명)
- `description` (text, 설정 및 소개)
- `status` (text, `draft` | `approved` | `archived`)
- `version` (int, 에셋 캐시 무효화용 버전)
- `created_at` (timestamptz)

### `character_assets` (AI 생성 에셋 및 저작권 이력)
- `id` (uuid, PK)
- `character_id` (uuid, FK -> `characters.id`)
- `asset_type` (text, `default` | `happy` | `sad` | `thumbnail`)
- `storage_path` (text, Supabase Storage 경로)
- `ai_tool_name` (text, 생성 AI 툴 및 모델명)
- `prompt_log` (text, 생성 프롬프트 기록)
- `human_edit_note` (text, 색보정·리터칭·합성 등 인간 창작 기여 내역)
- `copyright_checked` (boolean, 기존 IP/실존 인물 유사성 검수 완료 여부)
- `created_at` (timestamptz)

---

## 7. 비기능 요구사항 및 컴플라이언스 (Non-Functional & Compliance)
1. **성능 (Performance):**
   - Lighthouse PWA 점수 90점 이상, Mobile Performance 85점 이상 목표.
   - 캐릭터 이미지 전환 시 레이아웃 시프트(CLS < 0.1) 방지.
2. **보안 (Security):**
   - `SUPABASE_SERVICE_ROLE_KEY` 등 민감 키는 서버 환경변수로만 관리하고 클라이언트 번들에 노출 금지.
   - 관리자 에셋 업로드 및 상태 변경은 관리자 권한(Role) 검증 후 허용.
3. **저작권 및 AI 정책 준수:**
   - 특정 기존 캐릭터, 작가 화풍, 실존 인물을 직접 모방하는 프롬프트 사용 금지.
   - 서비스 내 이용약관 및 안내 영역에 AI 생성 이미지 활용 사실 고지(필요 시 워터마크/메타데이터 유지).

---

## 8. 마일스톤 (Milestones)
- **Phase 1 (1주차):** Next.js + Tailwind + Supabase 초기 세팅, DB 스키마 및 RLS 구축, PWA 기본 설정
- **Phase 2 (2주차):** AI 캐릭터 파이프라인 수립, 오리지널 캐릭터 에셋 생성·후편집·검수 및 Storage 업로드
- **Phase 3 (3~4주차):** 핵심 서비스 기능(인증, 캐릭터 조회 및 메인 인터랙션) 프론트엔드/백엔드 구현
- **Phase 4 (5주차):** 이미지 최적화, PWA 캐싱 테스트, 저작권/보안 최종 점검 및 베타 배포

---

## 9. 추후 구체화 필요 사항 (Open Questions)
- [ ] 서비스의 구체적인 도메인 및 핵심 유저 액션 확정 (예: AI 챗봇, 학습/습관 트래커, 수집형 게임, 웹툰/스토리 등)
- [ ] 캐릭터 생성에 사용할 메인 이미지 생성 AI 툴 최종 선정 (상업적 이용 약관 기준)
- [ ] 수익화 모델(무료 / 구독 / 인앱 결제 등) 도입 여부 및 시점