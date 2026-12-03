# AGENTS.md — Hisba Mobile (frontend)

This is the main guide for the project. The project is built according to the rules written here. When a new decision is made, add it to this file.

The architecture mirrors the web frontend `hisba-erp` (`../hisba-erp/AGENTS.md`): same layers, same folder names, same naming rules, adapted to React Native. When in doubt, do what the web project does.

## About the project

Hisba is a diagnostics and analytics platform for online marketplaces. It tracks products on marketplaces, stores their history (prices and other changes) and shows it. The mobile app is the on-the-go version: quick KPIs, marketplaces, and the promotion check (photo of a price tag → is the discount real).

Services (see `../hisba-erp/AGENTS.md` for details):

| Service | Role |
|---|---|
| `hisba-main` (Spring Boot) | The main backend. Errors are ProblemDetail `{ title, status, detail }`. Swagger: `http://localhost:8089/swagger-ui/index.html`, spec `/v3/api-docs` |
| `hisba-ai` (FastAPI) | Promotion checks and the AI chat. Locally port `9091`, Swagger `http://localhost:9091/docs`. Errors are `{ error, detail }`, money is a decimal string |
| `hisba-crawler` | Never called by the app |

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. Before writing code that touches an Expo, EAS or React Native API:

1. Read the major version of `expo` in `package.json` (now SDK 58).
2. Read the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, start from https://docs.expo.dev/llms.txt. Never answer from memory.

## Tech stack

- Expo SDK 58, React Native, React 19, TypeScript (strict)
- Expo Router (file-based routing in `src/app/`)
- TanStack Query (`@tanstack/react-query`) for server data, client in `lib/query-client.ts`
- axios for HTTP (see API instances)
- zod for form validation (see Validation)
- i18next + react-i18next + expo-localization: Uzbek, Russian, English
- lucide-react-native (+ react-native-svg) for icons, only through `components/icons`
- expo-secure-store for the token and small preferences, only through `lib/storage.ts`
- expo-blur (`BlurView`) for the glass of the floating tab bar
- expo-camera (`CameraView`: live QR/barcode scan, `scanFromURLAsync`: scan a photo) + expo-image-picker (pick a photo from the gallery). Permission texts are in `app.json` plugins
- Styling: **NativeWind 4.2.7** (Tailwind CSS v3 classes in `className`, same idea as the web's Tailwind). Our own `Base*` components on top; no other UI kit. Do not add `StyleSheet.create` or another styling library. NativeWind 5 (Tailwind v4) was still a release candidate when chosen; upgrade when it is stable and supports the SDK
- Config: `tailwind.config.js` (tokens), `babel.config.js` (`jsxImportSource: 'nativewind'` + `nativewind/babel`), `metro.config.js` (`withNativeWind`, input `src/global.css`), `nativewind-env.d.ts` (types). `babel-preset-expo` and `tailwindcss` are dev dependencies
- Client state: React context in `providers/` for app-wide state (theme, locale). A store library is not chosen yet (TBD)

Everything above runs in **Expo Go**. Before adding a library with native code that Expo Go does not include, discuss it: it forces a development build.

## Commands

```bash
npm install            # install dependencies
npm start              # start Metro (npx expo start); scan the QR code with Expo Go
npm run typecheck      # tsc --noEmit
npm run i18n:check     # check the translation files
npx expo install <pkg> # ALWAYS use this instead of npm install <pkg> (SDK-compatible versions)
npx expo-doctor        # diagnose dependency/config problems
```

Run `npm run typecheck` and `npm run i18n:check` after changes. Both must pass with no errors.

## Folder structure

All code lives in `src/`. Exceptions: `i18n/locales/` (translations) and `assets/` (images) at the project root.

```
src/
├── app/           # Expo Router routes ONLY (screens + _layout files)
├── api/           # axios instances per topic + token interceptor
├── components/
│   ├── base/      # Base* building blocks, grouped by kind (+ index.ts barrel)
│   ├── common/    # app-wide parts: Brand, ComingSoon, LoadError…
│   └── icons/     # index.ts: the only lucide-react-native import
├── constants/     # per page + app-wide in common/
│   └── common/
├── features/      # page-specific components, mirrors app/ pages
├── hooks/         # useXxx hooks (web: composables/)
├── lib/           # library setup: i18n.ts, query-client.ts, storage.ts
├── providers/     # React context providers + AppProviders
├── rest/
│   ├── service/   # functions that call endpoints
│   └── query/     # TanStack Query hooks
├── types/         # interfaces and types, same structure as constants/
├── utils/         # small pure helpers
└── validate/      # zod form validation schemas
i18n/locales/      # uz.json, ru.json, en.json
assets/images/     # brand images: hisba-icon.svg (same as hisba-erp/public/images) → hisba-icon-1024.png (rounded, for Brand)
                   # and hisba-app-icon-1024.png (square, opaque: iOS rounds app icons itself), + the two wordmarks
scripts/           # check-i18n.mjs
```

- Import with the `~/` alias (`~/components/base`, `~/rest/query/site/site.query`). No `../../` across folders.
- Unlike Nuxt there is no auto-import: import everything explicitly.

## Routes (`src/app/`)

- `src/app/` holds only route files. Everything else lives outside it.
- Every page is its own folder with an `index.tsx` inside (`dashboard/index.tsx`, not `dashboard.tsx`). Exceptions: `src/app/index.tsx` (redirects to `HOME_PATH`) and `_layout.tsx` files.
- Layout:
  - `_layout.tsx`: loads i18n, wraps the app in `AppProviders`, root `Stack`, status bar.
  - `(tabs)/_layout.tsx`: bottom tabs (`Tabs` from `expo-router/js-tabs`; the `expo-router` export is deprecated in SDK 58), built from `TABS` in `constants/common/tabs.ts`: 2 tabs · round scanner button (`center: true`, `ScanTabButton`) · 2 tabs, like banking apps. The bar is `LiquidTabBar` (`common/`): a floating blurred glass pill over the content; a colorless water drop (`LIQUID_COLORS`: own blur as a lens, clear fill, white rim, gloss, shade, neutral shadow — never a color fill; only the active icon/label is primary) slides to the active tab with the web's liquid curve and squash/stretch (`LIQUID_DURATION_MS`), instant with Reduce motion. SDK 58 tab bar props are `emitter` + `navigateToTab(routeKey)` (no `navigation`).
  - Role tabs: a `TABS` entry with `roles` is shown only to those roles, `hiddenForRoles` hides it from them. Every route is still declared; `LiquidTabBar` only draws the visible ones. Employees and admins (`FAKE_DISCOUNT_ROLES`) see "Nazorat" (fake discounts) in place of Settings (their settings are in the profile). Hiding a tab is not security: the page checks the role itself (`hasRole`, `utils/auth.ts`) and the backend checks the token.
  - The bar floats over the screens, so `TabBarSpaceProvider` gives tab screens the space to keep free (`useTabBarSpace()`, 0 in modals). `BaseScreen` adds it itself; a screen with its own `FlatList` adds it to `contentContainerStyle.paddingBottom`. A tab `name` is the route name: `<folder>/index` for a plain page folder, `<folder>` when it has its own `_layout.tsx`.
  - A tab with drill-down pages gets its own `Stack` (`(tabs)/marketplaces/_layout.tsx`): the tab bar stays visible, the stack shows the header and back button. Add its name to `OWN_HEADER` in the tabs layout.
- Every tab header has `HeaderAccount` on the right (`common/`): a profile icon (guest) or the user's initials; it opens `profile/`.
- Screen titles are the navigator header (`title` option, translated). A page sets a dynamic title with `<Stack.Screen options={{ title }} />`.
- **A page is the orchestrator**: route params, page state (period, selected tab), queries, and loading/error/empty guards. Page-specific UI goes into components in `features/<page>/`, data passed through props.
- Wrap every screen in `BaseScreen` (page background, padding, gap, pull-to-refresh).

Current tabs:

| Tab | Route | What it shows | Data |
|---|---|---|---|
| Bosh sahifa (house icon) | `(tabs)/dashboard/` | Header: Hisba logo on the left instead of a title (`brandHeader` in `TABS`). Content = mobile version of web `/dashboard`, no description text: error `BaseAlert`, 4 KPI tiles 2 per row (`DashboardStats`, price changes with ↑/↓), "Top promoters" (`DashboardPromotionRanking`: one `DashboardRankingRow` per marketplace — rank badge, logo, name + share bar, share %, discount; 1st/2nd/3rd rows tinted gold/silver/bronze via `DASHBOARD_MEDALS` and the `gold`/`silver`/`bronze` theme tokens; tap opens the marketplace). No chart panels (removed on purpose). Pull-to-refresh | `GET /sites/overview` → `SitesOverview` |
| Aksiyalar | `(tabs)/promotions/` | Endless list (`FlatList`, next page on scroll, pull-to-refresh). Header `PromotionsFilters`: search (debounced), marketplace chips with logos, sort + min-discount chips, total count. `PromotionCard`: photo with a green discount badge, name, brand · category, marketplace, price + struck-through old price, "since" date; tap opens the product on the marketplace site; its "AI batafsil" button opens `ai-chat/`. Footer `ListFooter` (`common/`): spinner / "all shown". Filters are page state (not in the URL) | `GET /promotions?siteId&q&minDiscount&sort&page&size` (`useInfiniteQuery`, `page` is 0-based) + `GET /sites` for the chips |
| Skaner (round middle button) | `(tabs)/promotion-check/` | The tab bar button does not switch tab: it opens `scanner/`. The scanner comes back with `PROMOTION_CHECK_PARAMS`: `code` (scanned text) or `photo` + `photoType` (local image), plus `at` so the same scan runs again; the page runs one check per new scan. States: `PromotionCheckStart` (no check yet) → `PromotionCheckAnalyzing` (photo preview, skeleton) → error `BaseAlert` (`PROMOTION_CHECK_ERRORS` by hisba-ai `error` code) or the report: `PromotionCheckConclusion` (verdict tile + badges, AI title/summary, prices read, checked at), `needsReview` warning, `PromotionCheckCandidates` for `ambiguous_product` (choose → `/manual`), `PromotionCheckAnalysis` (5 `BaseStat`, 2 per row), `PromotionCheckProduct`, `PromotionCheckRules`; then "New check". Not on mobile yet: the price history chart and correcting the prices | hisba-ai `POST /v1/checks/code` (`{ text }`, instant), `POST /v1/checks/photo` (multipart `image`, 2–5 s), `POST /v1/checks/manual` |
| — | `scanner/` (full-screen modal) | Live camera + `ScannerOverlay` (close · gallery · torch, frame corners, hint, round shutter at the bottom), `ScannerPermission` until camera access is granted. A code in the frame → code check; the shutter → photo check (JPEG, `PROMOTION_CHECK_PHOTO_QUALITY`); a gallery photo → code check if it has a code, else photo check. It closes itself and opens `/promotion-check` | Device camera, photo library |
| Marketplace'lar | `(tabs)/marketplaces/` | List of sites (`MarketplaceList`), skeleton/error/empty states, pull-to-refresh | `GET /sites` |
| — | `(tabs)/marketplaces/[id]/` | `MarketplaceHeader`, period `BaseSegmented` (7/30/90 days), `MarketplaceStats` (6 tiles 2 per row; each hint leads with its number: new items green, out of stock red, price ↑ red / ↓ green), `MarketplacePromotionChart` ("Promotion dynamics": selected day spelled out — on sale, average discount, tracked — above a `BaseBarChart` of `promotions[]`: bars = on sale, line = average discount; last day selected, tap a bar for another; empty state when no day had promotions). Previous data dimmed while a new period loads | `GET /sites` (same cached query) + `GET /sites/{id}/dashboard?from&to` |
| Sozlamalar | `(tabs)/settings/` | `LocaleSection`, `ThemeSection` (from `features/profile/`). Hidden for employees/admins | Device storage |
| Nazorat (shield icon, **employees and admins only**) | `(tabs)/fake-discounts/` (own `Stack`) | Mobile version of web `/fake-discounts`, header "Soxta chegirmalar". Others (even by link) get `FakeDiscountsNoAccess` (guest: sign-in button) and no request is sent. Endless list (`FlatList`, pull-to-refresh). Header `FakeDiscountsFilters`: status `BaseSegmented` (new by default / reviewed / all), marketplace chips, type chips, total count. `FakeDiscountCard`: photo, name, type badges, marketplace, promo price + struck-through old price, claimed discount + "real: X" (red when ≤ 0, `isFakeDiscount`), status + last detection; tap opens the case. Filters are page state | `GET /fake-discounts?status&siteId&type&page&size` (`useInfiniteQuery`, 0-based) + `GET /sites` for the chips |
| — | `(tabs)/fake-discounts/[id]/` | `FakeDiscountDetails`: product + badges + "open on site", 2×2 price tiles (promo price, claimed, real, 30-day range), findings in plain words (`BaseAlert`), tracking facts, review result. A NEW case adds `FakeDiscountReviewForm`: "send message" to the seller (native `Alert` confirm, cannot be undone, then "sent" + time) and "mark reviewed" with an optional note (`BaseInput multiline`, max 2000). Opens at once with the list's copy of the case | `GET /fake-discounts/{id}`, `POST /fake-discounts/{id}/warning`, `POST /fake-discounts/{id}/review` (`{ note? }`; updates the detail cache, invalidates the lists). Logout removes `['fake-discount']` from the cache |
| — | `profile/` (modal, from the header icon) | `ProfileHeader` (guest: sign in / sign up; signed in: initials, name, e-mail, role), settings (`LocaleSection`, `ThemeSection`), sign out, app version. No profile editing: hisba-main has no endpoint for it yet | `POST /auth/logout` |
| — | `ai-chat/` (full-screen modal, params = `AiChatRouteParams`: promotion id + pre-formatted name/site/image/prices) | "Hisba AI" chat about one promotion (web: `CommonAiChat`). Opens with the general explanation, then the user asks questions (ready `AI_CHAT_SUGGESTIONS` chips until the first one, or typed, max 500). `AiChatHeader` (Hisba logo, title, close), `AiChatPromotionCard`, `AiChatMessageBubble` (like ChatGPT: the user's question is a grey bubble on the right, the AI answer has no bubble or card — full-width text on the page; bouncing dots `AiChatTypingDots` while waiting / error + retry / verdict badge + title + the answer typed out letter by letter with a cursor, like ChatGPT: `useTypewriter`, ≥ `AI_TYPEWRITER_MIN_CHARS_PER_SECOND`, ends within `AI_TYPEWRITER_MAX_DURATION_MS`, tap the bubble to show it all, instant with Reduce motion; each answer is typed once (`typed`); rules and `template` note appear after it), `AiChatRules` (first answer only, `skipped` hidden), `AiChatComposer`. Messages are page state; each answer is one mutation. No new question while an answer is pending or still typing. The list follows new text only while the user is near the bottom (`AI_CHAT_STICK_TO_BOTTOM_PX`) | hisba-ai `POST /v1/promotions/{id}/explain` (`{ question? }`, 1–4 s). Error codes → `AI_CHAT_ERROR_KEYS` |
| — | `login/` (modal over the tabs) | `AuthCard` + `LoginForm` (email, password), link to register. Closes itself after sign-in | `POST /auth/login` |
| — | `register/` (modal) | Step 1 `RegisterForm` (name, Gmail, password) → step 2 `RegisterVerify` (6-digit code, resend countdown, change e-mail). The page owns the step | `POST /auth/register`, `/auth/register/verify`, `/auth/register/resend` |

## Shared components (`components/`)

### `base/`

Small, generic building blocks. No API calls, no business logic, no `common/` imports. They work only through props and callbacks and read only the theme (`useTheme`).

- Split into folders by kind, singular kebab-case: `text/`, `button/`, `panel/`… Every file starts with `Base`; the file name is the component name.
- Export every Base component from `components/base/index.ts` and import from `~/components/base`.
- Props types go in `types/base.ts`.
- **Strict rule**: pages, `features/` and `common/` use Base components, never raw `Text` or `TextInput` for UI. `View` with `className` for layout is fine; `Pressable` is fine for a custom tappable row inside `features/`. When something is missing, create `base/<kind>/Base<Name>.tsx` first.
- Every Base component takes `className` for layout tweaks from the outside (margin, flex, width). Join classes with `cn()` (`utils/cn.ts`).

| Need | Base component |
|---|---|
| Any text | `BaseText` (`variant`: display/h1/h2/h3/body/caption/overline, `tone`) |
| Button | `BaseButton` (`solid` / `soft` / `ghost`, `icon`, `loading`) |
| Screen container | `BaseScreen` (`scroll`, `refreshing`, `onRefresh`) |
| Card / panel | `BasePanel` (`title`, `description`, `actions`, `bodyClassName`) |
| KPI tile | `BaseStat` (`icon`, `hint` or `hintContent`, `loading`) |
| Inline message | `BaseAlert` (`color`: error/warning/success/primary, `icon`) |
| Empty / info state | `BaseEmptyState` (`icon`, `title`, `description`, `action`) |
| Loading | `BaseSkeleton` (size from `className`: `h-4 w-32`) |
| Logo / image with initials fallback | `BaseAvatar` (`size`: sm/md/lg, `square` for logos) |
| Tappable row | `BaseListItem` |
| Meter / share bar | `BaseProgress` (0–100) |
| Chart | `BaseBarChart` (bars + trend line on two axes, tap to select; drawn with `react-native-svg`, no chart library) |
| Small label | `BaseBadge` (`color`, `variant`: soft/solid) |
| Filter pill | `BaseChip` (`selected`, optional `imageUrl` logo) |
| Search field | `BaseSearchInput` (icon, clear button, no label) |
| Chat composer | `BaseMessageInput` (multiline + round send button) |
| Tabs / segmented control | `BaseSegmented` |
| Text field | `BaseInput` (`label`, `icon`, `error`, `help`, `trailing`, `multiline` = textarea) |
| Password | `BasePasswordInput` (lock icon, show/hide) |
| One-time code | `BaseCodeInput` (`length`, `onComplete`; number pad + e-mail/SMS autofill) |

### `common/`

App-wide parts: `Brand` (logo images, never redrawn; `size` md 32pt / lg 40pt; also the AI chat avatar), `ComingSoon`, `LoadError` (error + retry), `AuthCard` (frame of login/register), `ListFooter` (end of an endless list: spinner / "all shown"). They may read app state through hooks (`useTheme`, `useLocale`), take their own built-in texts from i18n, and never call `rest/` queries.

### Icons (`components/icons/index.ts`)

- The only file that imports `lucide-react-native` (Lucide, same set as the web).
- Export each icon as `Icon<Name>`; import from `~/components/icons`.
- Pass icons as components (`icon={IconStore}`); a component renders `<Icon size color strokeWidth />` with a theme color.

## Page components (`features/`)

- `features/<page>/` matches the page folder in `src/app/(tabs)/<page>/`. Drill-down pages of a section share the section folder (`marketplaces/[id]` → `features/marketplaces/`).
- Named exports, imported explicitly.
- A component used by more than one page goes in `components/`.

## Constants, types, validation

Same rules as the web project:

- hisba-ai check styles used by more than one page (verdicts, rule statuses, rule names) are in `constants/common/check.ts` (`CHECK_VERDICTS`, `CHECK_RULE_STATUSES`, `CHECK_RULE_NAMES`); a `BadgeColor` becomes a raw color with `badgeColorValue(colors, color)` (`utils/color.ts`).
- hisba-ai money and percents are decimal strings: `formatMoney` and `formatDecimalPercent` accept them for display; never calculate with them.

- `constants/<page>.ts` per page, app-wide in `constants/common/<subject>.ts`. Constants hold translation keys (`labelKey`), not texts.
- `types/<page>.ts` per page, app-wide in `types/common.ts`, Base props in `types/base.ts`, env in `types/env.d.ts`. Interfaces everywhere, no `any`, `import type`. Backend fields are nullable → show `—` (`EMPTY_VALUE`, `utils/format.ts`).
- `validate/<page>.ts`: zod schemas built by a function taking `t` (`createLoginSchema(key => t(key))`), messages are `validation.*` keys.
- Forms: `useForm(initial)` (`hooks/useForm.ts`) holds values and field errors; `form.validate(schema, onValid)` runs the schema and calls the mutation with the parsed data. Server errors show as a `BaseAlert` above the fields, via `apiErrorMessageByStatus(error, <PAGE>_ERROR_KEYS)` (status → translated text, `constants/<page>.ts`).

## Theme and styling

- Use the same semantic classes as the web (Nuxt UI names): `bg-page`, `bg-panel`, `bg-default`, `bg-muted`, `bg-elevated`, `bg-accented`, `text-default`, `text-toned`, `text-muted`, `text-dimmed`, `text-highlighted`, `border-default`, `bg-primary/10`, `text-error`… and the type scale `text-display` … `text-overline`. Never raw Tailwind colors (`bg-zinc-100`) or hex in components.
- One source of truth: `THEME_COLORS` (`constants/common/theme.ts`, copies the web tokens: primary "hisba" indigo, neutral zinc, page white/black). `ThemeProvider` turns the active palette into CSS variables with NativeWind `vars()` (`THEME_VARIABLES`, `--c-*`), and `tailwind.config.js` maps the classes to `rgb(var(--c-*) / <alpha-value>)`, so opacity modifiers work. Dark mode = swapping the variables; do not use `dark:` variants.
- Where a prop needs a raw color (icon `color`, navigator options, `RefreshControl`), use `useTheme().colors`.
- Theme preference `system | light | dark` is in `ThemeProvider`, saved in SecureStore.
- Number formatting: `useNumberFormat()` (`formatInteger`, `formatPercent`, `formatSignedDecimal`, `formatMoney`, `formatDateTime`, same as the web) + `orEmpty()` for `—`. Dates: `useDate().formatDateShort` with translated month names (`date.monthsShort.*`), because device Intl is weak for Uzbek.
- Long server lists: `FlatList` + `useInfiniteQuery` (scroll pagination), never load everything at once.
- No vertical scroll bars on main content (`showsVerticalScrollIndicator={false}` in `BaseScreen`, lists and the chat).
- Keep screens short: no description line under the header, no text that repeats what the title or numbers already say.
- Color means something (primary = action, success/warning/error = state), never decoration.
- Exception: things drawn over the live camera (`features/scanner/`) and content on a `bg-primary` button use fixed `white` / `black`, because the background is not the theme.
- Touch targets are at least 44pt high. Give tappable things `accessibilityRole` and a label.

## Languages (`i18n/locales/`)

- `uz.json` is the base; `ru.json` and `en.json` have exactly the same keys. `npm run i18n:check` enforces this.
- Placeholders are i18next style: `{{count}}` (the web uses `{count}`).
- In components: `const { t } = useTranslation()`. The current locale and `intlLocale` (for `Intl` number formatting) come from `useLocale()`.
- The device language is used on first launch (if uz/ru/en), the user's choice is saved in SecureStore.

## Environment variables

Set in `.env` (not committed; `.env.example` is). Only `EXPO_PUBLIC_*` variables reach the app, read as `process.env.EXPO_PUBLIC_X` (dot notation only). Types in `types/env.d.ts`. They are inlined at bundle time: after a change restart with `npx expo start --clear`. Never put secrets in them.

| Variable | Purpose |
|---|---|
| `EXPO_PUBLIC_BASE_API_URL` | `hisba-main` base URL, including `/api` (locally port `8089`, same as the web's `VITE_BASE_API_URL`) |
| `EXPO_PUBLIC_AI_API_URL` | `hisba-ai` base URL, without a path (locally port `9091`, same as the web's `VITE_AI_API_URL`) |

On a real phone `localhost` is the phone itself: use the PC's LAN IP (`http://192.168.x.x:8089/api`), phone and PC on the same Wi-Fi. **After changing `.env` always restart with `npx expo start --clear` from a new terminal.** Expo never overrides a variable that is already in the process environment, so a terminal that got old `EXPO_PUBLIC_*` values keeps sending the app to the wrong server (this happened twice: ports 8080 and 8082 are Docker copies of hisba-main / hisba-ai without our data, so the app showed "could not connect" and AI 404s). That is why `.vscode/settings.json` has `python.terminal.useEnvFile: false`: with `true`, VS Code copies `.env` into every new terminal and the copy goes stale. The backend does not need CORS for native requests (only for `expo start --web`).

Standalone iPhone build without a paid Apple account: on a Mac, `npx expo run:ios --device --configuration Release` signed with a free Personal Team in Xcode (bundle id `uz.hisba.mobile`; the app stops opening after 7 days, then build again). `app.json` allows plain `http` on iOS (`NSAllowsArbitraryLoads`) because the backends have no HTTPS yet; remove it once they do. The API URLs are baked in at build time.

## API instances (`api/`) and REST (`rest/`)

Exactly like the web project:

```
page / feature  →  rest/query  →  rest/service  →  api instance  →  endpoint
```

- `api/<topic>.api.ts`: one axios instance per `hisba-main` feature (`site`, `brand`, `product`, `product-price-history`, `promotion`, `fake-discount`) plus `check` for `hisba-ai`, wrapped in `intercept()`.
- `api/auth.api.ts`: plain instance for `/auth/*` (no interceptor, or refresh would loop).
- `api/explanation.api.ts`: hisba-ai, no token (like the web). Its errors are `AxiosError<CheckApiError>` (`{ error, detail }`), not `ApiError`.
- `api/intercept.ts`: all token handling. Before a request: waits for the saved session, sends `Authorization: Bearer <access>`, refreshes first when the access token is (almost) expired. After a `401`: one refresh + retry. Parallel requests share one refresh call (the refresh token is rotated). A rejected refresh signs out; no answer (offline) keeps the session.
- Session: `lib/auth-session.ts` is a small store (memory + SecureStore `authSession`) because the interceptor runs outside React. Components read it with `useAuth()` (`user`, `isAuthenticated`, `ready`); `AppProviders` loads it at start. Signing in/out happens only in `rest/query/auth` (`authSession.set` / `clear`). Login is optional: every screen works for guests, like on the web, except the employee-only section. Roles: `CITIZEN`, `EMPLOYEE`, `ADMIN` (`USER_ROLES`); role lists live in `constants/common/auth.ts` (`FAKE_DISCOUNT_ROLES`), checked with `hasRole(user, roles)`.
- `rest/service/<topic>/<topic>.service.ts`: exports `<topic>Service`, plain async functions, no TanStack code.
- `rest/query/<topic>/<topic>.query.ts`: exports `use<Topic>Query()` returning every hook. Error type `AxiosError<ApiError>`.
- **Strict rule: everything TanStack Query lives in `rest/query/`** (plus `lib/query-client.ts`). Pages, features, components and hooks never import `@tanstack/react-query`.
- Query keys start with the topic: `['site', 'dashboard', siteId, from, to]`. A mutation invalidates what it changes in its own `onSuccess`.
- In-page API error text: `useApiError().apiErrorMessage(error)` (`detail`, then `message`, else the network text).
- `types/site.ts` and `rest/service/site/site.service.ts` are the same as on the web; keep them in sync when the backend changes.
