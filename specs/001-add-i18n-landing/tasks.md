# Tasks: Add i18n for Landing/Home Page

**Input**: Design documents from `/specs/001-add-i18n-landing/`

**Prerequisites**: plan.md (required), spec.md (required for user stories)

**Tests**: Required per Constitution Principle II ("every new feature MUST include corresponding tests; untested code MUST NOT be merged")

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Install i18n dependency and create directory structure

- [ ] T001 Install vue-i18n@9 dependency via `npm install vue-i18n@9`
- [ ] T002 Create directory structure `src/i18n/` and `src/i18n/locales/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core i18n infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T003 [P] Create Chinese (default) locale file `src/i18n/locales/zh.json` with all translation keys organized by component section (header, home, footer) per plan.md locale structure
- [ ] T004 [P] Create English locale file `src/i18n/locales/en.json` with all translation keys matching zh.json structure
- [ ] T005 [P] Create Russian locale file `src/i18n/locales/ru.json` with all translation keys matching zh.json structure
- [ ] T006 [P] Create Korean locale file `src/i18n/locales/ko.json` with all translation keys matching zh.json structure
- [ ] T007 Create vue-i18n instance in `src/i18n/index.ts` — use `createI18n` with legacy: false, default locale 'zh', fallback locale 'zh', import all 4 locale JSON files
- [ ] T008 [P] Create domain term lookup file `src/data/i18n-lookup.json` with translated titles, departments, and specialties for all 4 locales (zh, en, ru, ko)
- [ ] T009 Register vue-i18n plugin in `src/main.ts` — import i18n instance from `src/i18n/index.ts` and call `app.use(i18n)`
- [ ] T010 Wrap app root with `a-config-provider` in `src/App.vue` — bind locale prop to Ant Design Vue locale pack matching current i18n locale (import from `ant-design-vue/es/locale/zh_CN`, `en_US`, `ru_RU`, `ko_KR`)

**Checkpoint**: Foundation ready — vue-i18n is installed, configured, and registered; all 4 locale files exist; i18n-lookup.json exists; Ant Design Vue locale binding is in place

---

## Phase 3: User Story 1 - Switch Language via Header Selector (Priority: P1) 🎯 MVP

**Goal**: Users can switch the display language of the home page via a header selector, and all visible text updates immediately without page reload.

**Independent Test**: Navigate to home page, click language selector, pick a different language (e.g., English), verify all text (header nav, hero section, stats labels, rooms section, footer) updates. Switch back to 中文 and verify restoration.

### Tests for User Story 1

> **NOTE: Write these tests FIRST, ensure they FAIL before implementation**

- [ ] T011 [P] [US1] Unit test for i18n composable in `src/i18n/index.spec.ts` — test locale detection fallback chain (stored → browser → default 'zh'), test localStorage read/write with TTL, test corrupted localStorage fallback, test unsupported browser language fallback
- [ ] T012 [P] [US1] Component test for language selector in `src/components/AppHeader.spec.ts` — test that selecting a language updates i18n locale, test active language is visually indicated, test keyboard navigation (Tab/Enter/Arrow), test 4 options rendered

### Implementation for User Story 1

- [ ] T013 [US1] Add language selector dropdown to `src/components/AppHeader.vue` — use Ant Design Vue `a-select` with 4 options (中文, English, Русский, 한국어), bind to i18n locale via `useI18n()`, display globe icon or label prefix, visually indicate active language
- [ ] T014 [US1] Replace all hard-coded Chinese strings with `$t()` / `t()` calls in `src/components/AppHeader.vue` — brand name, nav items (首页/问诊/医生/关于), login button (医生登录), and language selector label
- [ ] T015 [P] [US1] Replace all hard-coded Chinese strings with `$t()` / `t()` calls in `src/views/Home.vue` — hero title/subtitle/features, CTA buttons (立即问诊/查看医生), stats labels (专业医生/问题总数/待响应问题/在线诊室), rooms section title/subtitle/button/online badge
- [ ] T016 [P] [US1] Replace all hard-coded Chinese strings with `$t()` / `t()` calls in `src/components/AppFooter.vue` — brand description, quick links section (快速链接/首页/问诊/医生团队/关于我们), contact section (联系我们/热线/工作时间/邮箱), legal section (法律信息/隐私政策/服务条款/医疗免责声明), copyright line
- [ ] T017 [US1] Implement i18n-lookup helper in `src/views/Home.vue` — import `i18n-lookup.json`, create a composable or inline function to translate domain terms (doctor titles, department names, specialty tags) using current locale, apply to doctor card rendering where titles/departments/specialties are displayed

**Checkpoint**: Language selector works — switching language updates all visible text on the home page immediately. This is the MVP.

---

## Phase 4: User Story 2 - Persist Language Preference Across Sessions (Priority: P2)

**Goal**: Returning visitors see the app in their previously selected language automatically; first-time visitors get browser language detection with zh fallback.

**Independent Test**: Select a non-default language (e.g., Русский), close the browser tab, reopen the app, verify Russian is still active. Clear localStorage, set browser language to English, reload, verify English is auto-detected.

### Tests for User Story 2

- [ ] T018 [P] [US2] Component test for language persistence in `src/components/AppHeader.spec.ts` — test that stored locale is restored on mount, test that browser language is used when no stored preference exists, test that unsupported browser language falls back to 'zh'

### Implementation for User Story 2

- [ ] T019 [US2] Add localStorage persistence for language preference in `src/i18n/index.ts` — write locale to localStorage key `locale` on change (with 30-day TTL via timestamp), read on init before creating i18n instance, handle corrupted/missing values by falling back to default
- [ ] T020 [US2] Add browser language detection in `src/i18n/index.ts` — read `navigator.language`, extract primary subtag (e.g., 'zh-CN' → 'zh'), match against supported locales (zh/en/ru/ko), fall back to 'zh' if no match; use only when no stored preference exists
- [ ] T021 [US2] Sync language selector state with persisted preference on mount in `src/components/AppHeader.vue` — ensure the `a-select` v-model reflects the resolved locale from i18n instance (stored preference → browser detection → default)

**Checkpoint**: Language preference persists across sessions; browser language is auto-detected on first visit

---

## Phase 5: User Story 3 - Language-Aware Number Formatting (Priority: P3)

**Goal**: Numeric values in the statistics section follow locale-specific formatting conventions (e.g., "1,234" in English vs "1 234" in Russian).

**Independent Test**: Switch to English and verify stats numbers use comma grouping; switch to Russian and verify space grouping; verify Chinese and Korean use comma grouping.

### Implementation for User Story 3

- [ ] T022 [US3] Configure vue-i18n `numberFormats` for all 4 locales in `src/i18n/index.ts` — add `numberFormats` option to `createI18n` with 'decimal' format for zh/en/ko (comma separator) and ru (space separator)
- [ ] T023 [US3] Apply locale-aware number formatting in `src/views/Home.vue` — replace hard-coded number interpolation for stats values (专业医生/问题总数/待响应问题/在线诊室 counts) with `$n()` / `n()` using the 'decimal' format

**Checkpoint**: Statistics numbers display with locale-appropriate grouping separators

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Quality assurance and final verification

- [ ] T024 [P] Verify WCAG 2.1 AA accessibility for language selector in `src/components/AppHeader.vue` — ensure keyboard navigation (Tab, Enter, Arrow keys), add aria-label to a-select, verify screen reader announces current language
- [ ] T025 [P] Audit zero hard-coded strings — grep Home.vue, AppHeader.vue, AppFooter.vue for any remaining Chinese characters in template/script that should be i18n keys; fix any found
- [ ] T026 [P] Verify responsive layout at breakpoints (375px, 768px, 1024px, 1440px) after i18n text replacement — check that Russian/Korean text lengths do not cause overflow or layout breakage per Constitution Principle III
- [ ] T027 Run quickstart.md validation — start dev server, test all 4 language switches, verify persistence across reload, verify number formatting per locale, verify fallback behavior, verify language switch completes within 500ms (SC-001), verify no layout shift beyond natural text length differences (SC-005)

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - US1 (Phase 3) can start after Phase 2
  - US2 (Phase 4) depends on US1 (needs working language selector to sync with)
  - US3 (Phase 5) depends on US1 (needs i18n integration in Home.vue to apply formatting)
- **Polish (Phase 6)**: Depends on all user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — No dependencies on other stories
- **User Story 2 (P2)**: Depends on US1 — persistence syncs with the language selector and i18n instance from US1
- **User Story 3 (P3)**: Depends on US1 — number formatting applies to stats section already i18n-integrated by US1

### Within Each User Story

- Locale files (T003-T006) before i18n instance (T007)
- i18n instance (T007) before plugin registration (T009)
- Plugin registration (T009) before any component i18n usage
- Component string replacements (T014-T016) can run in parallel after selector is added (T013)

### Parallel Opportunities

- **Phase 1**: T001 and T002 can run together
- **Phase 2**: T003, T004, T005, T006, T008 can all run in parallel (different files)
- **Phase 3**: T011, T012 (tests), then T015, T016 can run in parallel (different component files)
- **Phase 5**: T022 and T023 are sequential (T023 depends on T022 format config)
- **Phase 6**: T024, T025, T026 can run in parallel

---

## Parallel Example: User Story 1

```bash
# After T013 (language selector) is complete, launch these in parallel:
Task: "Replace hard-coded strings with $t() calls in src/views/Home.vue"
Task: "Replace hard-coded strings with $t() calls in src/components/AppFooter.vue"
# T014 (AppHeader strings) can also run in parallel with T015/T016
# since it's the same pattern in a different file
```

## Parallel Example: Foundational Phase

```bash
# Launch all locale file creation in parallel:
Task: "Create Chinese locale file src/i18n/locales/zh.json"
Task: "Create English locale file src/i18n/locales/en.json"
Task: "Create Russian locale file src/i18n/locales/ru.json"
Task: "Create Korean locale file src/i18n/locales/ko.json"
Task: "Create domain term lookup src/data/i18n-lookup.json"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup (install vue-i18n, create dirs)
2. Complete Phase 2: Foundational (locale files, i18n instance, plugin registration, ConfigProvider)
3. Complete Phase 3: User Story 1 (language selector + all string replacements)
4. **STOP and VALIDATE**: Switch between all 4 languages, verify all text updates
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test language switching → Deploy/Demo (MVP!)
3. Add User Story 2 → Test persistence & detection → Deploy/Demo
4. Add User Story 3 → Test number formatting → Deploy/Demo
5. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: T013 → T014 (AppHeader selector + strings)
   - Developer B: T015 (Home.vue strings) — parallel with A after T013
   - Developer C: T016 (AppFooter strings) — parallel with A after T013
3. Then US2 and US3 are quick follow-ups

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Doctor names (proper nouns) remain untranslated per FR-008
- RTL layout not needed — all 4 languages are LTR
- Ant Design Vue locale packs handle component-level translations (pagination, etc.)
