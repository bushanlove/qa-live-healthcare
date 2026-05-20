# Implementation Plan: Add i18n for Landing/Home Page

**Branch**: `001-add-i18n-landing` | **Date**: 2026-05-20 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-add-i18n-landing/spec.md`

## Summary

Add internationalization (i18n) support to the landing/home page of the QA Live Healthcare application. Users can switch between four languages (中文, English, Русский, 한국어) via a header selector. The selected language persists across sessions via localStorage. Locale-aware number formatting is applied to the statistics section. The scope covers Home.vue, AppHeader.vue, and AppFooter.vue — all hard-coded Chinese strings are externalized into locale files.

## Technical Context

**Language/Version**: TypeScript 5.5+ (strict mode enabled)

**Primary Dependencies**: Vue 3.5, vue-i18n 9.x, Ant Design Vue 4.x, Day.js

**Storage**: Browser localStorage for language preference

**Testing**: Vitest + Vue Test Utils + happy-dom

**Target Platform**: Modern browsers (Chrome, Firefox, Safari, Edge — latest 2 versions)

**Project Type**: Web application (SPA)

**Performance Goals**: Language switch < 500ms, LCP < 2.5s

**Constraints**: No page reload on language switch; no new UI component libraries beyond Ant Design Vue

**Scale/Scope**: 3 components (Home.vue, AppHeader.vue, AppFooter.vue), 4 locales

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Principle | Status | Notes |
|-----------|--------|-------|
| I. Code Quality | ✅ Pass | TypeScript strict, `<script setup>`, composables for i18n logic |
| II. Testing Standards | ✅ Pass | Unit tests for composable, component tests for language switching |
| III. UX Consistency | ✅ Pass | Ant Design Vue locale integration, a11y for selector, i18n externalized |
| IV. Performance | ✅ Pass | Locale files are static JSON (tree-shakeable), switch is reactive (no reload) |

No violations. Plan aligns with all four principles.

## Research

### i18n Library Selection: vue-i18n

**Decision**: Use `vue-i18n` v9.x — the official i18n library for Vue 3.

**Rationale**:
- First-class Vue 3 / Composition API support with `useI18n()` composable
- Reactivity: locale switching triggers instant re-render without page reload
- `vue-i18n` is the de facto standard; matches Constitution Principle I (well-structured, maintainable)
- Supports message formatting, pluralization, and number formatting via Intl API
- Ant Design Vue provides official locale packs (`ant-design-vue/es/locale/zh_CN`, etc.) compatible with vue-i18n

**Alternatives rejected**:
- Custom reactive store: Reinvents message resolution, lacks number/date formatting, pluralization
- vue-i18n-next: Same as vue-i18n v9 (just the beta name)

### Ant Design Vue Locale Integration

Ant Design Vue components (date pickers, pagination, etc.) have built-in locale support. When the app locale changes, the Ant Design Vue `ConfigProvider` must receive the matching locale object. This is done via `a-config-provider` wrapping the app root and binding its `locale` prop to the current Ant Design Vue locale pack.

### Number Formatting

Use `Intl.NumberFormat` (built into all modern browsers) via vue-i18n's `$n()` function or `useI18n().n()`. This provides locale-specific grouping separators automatically:
- en: 1,234
- zh: 1,234
- ru: 1 234
- ko: 1,234

### Browser Language Detection

Use `navigator.language` (or `navigator.languages[0]`) to detect the user's preferred language on first visit. Extract the primary language subtag (e.g., `"zh-CN"` → `"zh"`) and match against the four supported locale codes. Fall back to `zh` if no match.

## Project Structure

### Documentation (this feature)

```text
specs/001-add-i18n-landing/
├── spec.md
├── plan.md              # This file
└── tasks.md             # Phase 2 output (via /speckit.tasks)
```

### Source Code (repository root)

```text
src/
├── i18n/
│   ├── index.ts              # vue-i18n instance creation, locale detection, export
│   └── locales/
│       ├── zh.json           # Chinese translations (default)
│       ├── en.json           # English translations
│       ├── ru.json           # Russian translations
│       └── ko.json           # Korean translations
├── components/
│   ├── AppHeader.vue         # Updated: language selector + i18n keys
│   ├── AppFooter.vue         # Updated: i18n keys
│   └── HelloWorld.vue        # Unchanged (not in scope)
├── views/
│   └── Home.vue              # Updated: i18n keys + number formatting
├── store/
│   └── index.ts              # Unchanged (data model not affected)
├── router/
│   └── index.ts              # Unchanged
├── data/
│   ├── doctor-user-list.json # Unchanged (proper nouns stay as-is)
│   ├── i18n-lookup.json      # NEW: translated departments, specialties, titles
│   ├── patient-user.json     # Unchanged
│   └── question-list.json    # Unchanged
├── App.vue                   # Updated: ConfigProvider locale binding
├── main.ts                   # Updated: install vue-i18n plugin
└── style.css                 # Unchanged
```

**Structure Decision**: Single project (existing Vue SPA). New `src/i18n/` directory for i18n infrastructure. New `src/data/i18n-lookup.json` for translated domain terms (departments, specialties, titles).

## Data Model

### i18n Lookup (src/data/i18n-lookup.json)

Translatable domain terms that come from JSON data but need locale-specific rendering:

```text
i18n-lookup.json
├── titles                    # Doctor titles by locale
│   ├── zh: { "主任医师": "主任医师", ... }
│   ├── en: { "主任医师": "Chief Physician", ... }
│   ├── ru: { "主任医师": "Главный врач", ... }
│   └── ko: { "主任医师": "수석의사", ... }
├── departments               # Department names by locale
│   ├── zh: { "心内科": "心内科", ... }
│   ├── en: { "心内科": "Cardiology", ... }
│   ├── ru: { "心内科": "Кардиология", ... }
│   └── ko: { "心内科": "심장내과", ... }
└── specialties               # Specialty tags by locale
    ├── zh: { "高血压": "高血压", ... }
    ├── en: { "高血压": "Hypertension", ... }
    ├── ru: { "高血压": "Гипертония", ... }
    └── ko: { "高血压": "고혈압", ... }
```

### Locale File Structure (src/i18n/locales/*.json)

Each locale file is organized by component/section:

```text
{
  "header": {
    "brandName": "QA Live Healthcare",
    "nav": { "home": "首页", "consultation": "问诊", "doctors": "医生", "about": "关于" },
    "login": "医生登录",
    "langSelector": "语言"
  },
  "home": {
    "hero": { "title": "...", "subtitle": "...", "feature1": "...", "feature2": "...", "feature3": "..." },
    "cta": { "consultNow": "立即问诊", "viewDoctors": "查看医生" },
    "stats": { "doctors": "专业医生", "questions": "问题总数", "active": "待响应问题", "sessions": "在线诊室" },
    "rooms": { "title": "开放诊室", "subtitle": "...", "enterRoom": "进入诊室", "online": "在线" }
  },
  "footer": {
    "brand": { "title": "QA Live Healthcare", "desc1": "...", "desc2": "..." },
    "quickLinks": { "title": "快速链接", "home": "首页", "consultation": "问诊", "doctors": "医生团队", "about": "关于我们" },
    "contact": { "title": "联系我们", "hotline": "...", "hours": "...", "email": "..." },
    "legal": { "title": "法律信息", "privacy": "隐私政策", "terms": "服务条款", "disclaimer": "医疗免责声明" },
    "copyright": "© 2025 QA Live Healthcare. All rights reserved."
  }
}
```

## Quickstart

### Prerequisites

- Node.js 18+ installed
- npm (or pnpm/yarn)

### Setup & Run

```bash
# 1. Install vue-i18n
npm install vue-i18n@9

# 2. Start dev server
npm run dev
```

### Verification

1. Open the app in a browser
2. Locate the language selector in the header (globe icon or dropdown)
3. Click and select "English" — all text on the home page should switch to English
4. Select "Русский" — text should switch to Russian
5. Select "한국어" — text should switch to Korean
6. Select "中文" — text should return to Chinese
7. Reload the page — last selected language should persist

## Complexity Tracking

No constitution violations. Table left empty.

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| — | — | — |
