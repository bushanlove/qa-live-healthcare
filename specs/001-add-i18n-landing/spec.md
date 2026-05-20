# Feature Specification: Add i18n for Landing/Home Page

**Feature Branch**: `001-add-i18n-landing`

**Created**: 2026-05-20

**Status**: Draft

**Input**: User description: "add i18n function in landing/home page. Support 4 languages: 中文 (zh), English (en), Русский (ru), 한국어 (ko)."

## Clarifications

### Session 2026-05-20

- Q: 支持的 i18n 语言是什么？ → A: 4 种语言：中文 (zh)、英文 (en)、俄文 (ru)、韩文 (ko)

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Switch Language via Header Selector (Priority: P1)

A visitor arrives at the QA Live Healthcare home page. They see a language selector in the header area. By clicking it, they choose from four supported languages (中文, English, Русский, 한국어). The entire home page — including header navigation, hero section, statistics labels, active rooms section, and footer — immediately updates to display content in the selected language without a full page reload.

**Why this priority**: This is the core interaction that enables all other i18n value. Without a working language switcher, no translated content is reachable.

**Independent Test**: Navigate to the home page, click the language selector, pick a different language, and verify all visible text on the page changes to that language. Verify switching back restores the original language.

**Acceptance Scenarios**:

1. **Given** the home page is loaded in the default language (中文), **When** the user clicks the language selector and chooses "English", **Then** all text on the home page (header menu items, hero title/subtitle/features, statistics labels, active rooms section, footer content) updates to English immediately without a page reload.
2. **Given** the home page is displaying English content, **When** the user selects "Русский", **Then** all text updates to Russian immediately.
3. **Given** the user has switched to a non-default language, **When** they navigate to another page and return to the home page, **Then** their previously selected language is still active.

---

### User Story 2 - Persist Language Preference Across Sessions (Priority: P2)

A returning visitor reopens the QA Live Healthcare application in a new browser tab or after closing the browser. The application remembers their last-selected language and displays content in that language automatically, without requiring them to select it again.

**Why this priority**: Persisting preference removes friction for repeat visitors and is a baseline expectation for multi-language applications. It enhances UX consistency (Constitution Principle III).

**Independent Test**: Select a non-default language, close the browser tab, reopen the application, and verify the previously selected language is applied automatically.

**Acceptance Scenarios**:

1. **Given** the user selected "English" and closes the browser tab, **When** they reopen the application in a new tab within 30 days, **Then** the home page displays in English.
2. **Given** the user has no previously stored language preference, **When** they visit the home page for the first time, **Then** the browser's language preference (if it matches one of the four supported languages) is used; otherwise, Chinese (中文) is used as the default.

---

### User Story 3 - Language-Aware Number Formatting (Priority: P3)

When statistical numbers (doctor count, question count, etc.) are displayed on the home page, they respect locale-specific formatting conventions for the active language. For example, large numbers may use different grouping separators in different locales.

**Why this priority**: Proper locale formatting is a polish item that reinforces professional quality and avoids confusing number displays for non-Chinese users. It is lower priority than core translation and persistence.

**Independent Test**: Switch to each supported language and verify that numeric values in the statistics section follow the locale-appropriate formatting (e.g., "1,234" in English vs "1 234" in Russian for the same number).

**Acceptance Scenarios**:

1. **Given** the language is set to English, **When** the statistics section displays a count of 1,234 doctors, **Then** the number is formatted as "1,234".
2. **Given** the language is set to Russian, **When** the same count is displayed, **Then** the number is formatted as "1 234".

---

### Edge Cases

- What happens when a user's browser language is set to a language not among the four supported (e.g., French, Japanese, Arabic)? The application falls back to the default language (中文).
- What happens if the language preference stored in localStorage is corrupted or references a no-longer-supported locale? The application falls back to the default language gracefully without errors.
- What happens when dynamic content (e.g., doctor names, specialty tags loaded from JSON data) contains language-specific values? Doctor names remain in their original form (proper nouns); specialty tags use translated values where available, falling back to the original language if no translation exists.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The application MUST display a language selector in the header that allows users to choose from four supported languages: 中文 (zh), English (en), Русский (ru), and 한국어 (ko).
- **FR-002**: When the user selects a language, all user-facing text on the home page (Home.vue), header (AppHeader.vue), and footer (AppFooter.vue) MUST update to the selected language immediately without requiring a full page reload.
- **FR-003**: All user-facing strings in the home page, header, and footer MUST be externalized into locale files; no hard-coded text MAY remain in component templates or scripts.
- **FR-004**: The application MUST persist the user's language preference in browser localStorage so that the selected language persists across browser sessions for up to 30 days.
- **FR-005**: On first visit with no stored preference, the application MUST attempt to detect the user's preferred language from the browser's language settings (Accept-Language header / navigator.language); if the detected language is among the four supported languages, it MUST be used; otherwise, 中文 (zh) MUST be used as the default.
- **FR-006**: The language selector MUST visually indicate the currently active language.
- **FR-007**: Numeric values in the statistics section MUST be formatted according to locale-specific conventions for the active language.
- **FR-008**: Doctor names (proper nouns) MUST remain in their original language regardless of the selected locale; specialty tags and department names MUST display translated values where available.

### Key Entities

- **Locale**: Represents a supported language with a code (zh, en, ru, ko) and display name (中文, English, Русский, 한국어). Used to select and apply translations.
- **Translation Bundle**: A collection of key-value pairs mapping translation keys to localized strings for a given locale. Organized by component or section (e.g., header, home, footer).
- **Language Preference**: The user's selected language, stored in localStorage, with a fallback chain: stored preference → browser language → default (zh).

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Users can switch the display language of the home page with a single click on the language selector, and all visible text updates within 500ms.
- **SC-002**: Returning users see the application in their previously selected language without any manual interaction, measured by automatic language restoration on page load.
- **SC-003**: Zero hard-coded user-facing strings remain in the Home.vue, AppHeader.vue, and AppFooter.vue component templates after implementation.
- **SC-004**: The language selector is accessible via keyboard navigation and screen readers, meeting WCAG 2.1 AA standards (aligned with Constitution Principle III).
- **SC-005**: Language switching does not cause any visible layout shift or content reflow beyond what is naturally required by different text lengths.

## Assumptions

- The four supported languages are 中文 (zh), English (en), Русский (ru), and 한국어 (ko), as explicitly specified by the user.
- Translation content will be provided as static locale files bundled with the application; no server-side translation API is required for this feature.
- Doctor names and other proper nouns from JSON data files are not translated; only UI chrome text (labels, headings, buttons, descriptions) is in scope.
- The language selector is placed in the header alongside existing navigation, consistent with common web application patterns.
- Only the home/landing page, header, and footer are in scope for this feature. Other pages (Consultation, Doctors, About, DoctorLogin, DoctorRoom) may be localized in future features.
- RTL (right-to-left) layout support is not required since all four supported languages are LTR.
- The existing Ant Design Vue component library provides locale packs that will be leveraged for component-level translations (e.g., pagination, empty states).
