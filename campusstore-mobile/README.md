# CampusStore 🎒

A mobile **campus-essentials browsing app** built with Expo, React Native and TypeScript.
Students can explore stationery, snacks, study gear, bottles and room essentials available
at the campus store. It is a browsing interface only — there is no checkout.

## Run it

```bash
npm install
npx expo start        # press a (Android), i (iOS) or scan the QR code with Expo Go
npx tsc --noEmit      # type-check
```

## Milestones

| Tag | Milestone |
|---|---|
| `assignment-1` | Static Home shell |
| `assignment-2` | Controlled search + reusable category grid |
| `assignment-3` | Stack + Tabs + dynamic category detail screen |

## Change summary

### Assignment 1 — Static Home shell
- Replaced the template home screen (`src/app/index.tsx`) with the CampusStore Home.
- Header with app name, tagline *"Ready for your next class"*, campus location and info chips,
  laid out with `flexDirection: 'row'`.
- Search area with an (uncontrolled) `TextInput` and informative placeholder.
- `ScrollView` with the **Shop by Category** title, intro text and an "exam week" note card.
- All styles live in `StyleSheet.create`; screen wrapped in `SafeAreaView`; all text is inside `<Text>`.

### Assignment 2 — Interactive Home + data-driven categories
- Search is now **controlled**: `searchQuery` state drives `value` / `onChangeText`.
- A ✕ clear button appears only while the input is non-empty.
- `Searching for: …` preview appears only when `searchQuery.trim()` is non-empty (no filtering yet).
- New `src/data/categories.ts` exports the `Category` type and 6 campus categories.
- New reusable `src/components/CategoryCard.tsx` (typed `category` + `onPress` props, accessible
  `Pressable`, `Image`, and a letter-tile fallback if the image fails to load).
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

### Assignment 3 — Category navigation
- Root `src/app/_layout.tsx` is now a **Stack**; the `(tabs)` group is hidden from its header.
- New `src/app/(tabs)/_layout.tsx` keeps the template's native tabs (`AppTabs`); Home and Explore
  moved into `(tabs)/` unchanged.
- Category tap now calls `router.push({ pathname: '/category/[id]', params: { id } })` instead of an alert.
- New single dynamic screen `src/app/category/[id].tsx`: typed `useLocalSearchParams`,
  `categories.find(...)`, header title `category?.name ?? 'Category'`, and a
  "Products coming next" placeholder.
- Unknown IDs (e.g. `/category/999`) show a **Category not found** view with a Back to Home button.
