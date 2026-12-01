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

## Change summary

### Assignment 1 — Static Home shell
- Replaced the template home screen (`src/app/index.tsx`) with the CampusStore Home.
- Header with app name, tagline *"Ready for your next class"*, campus location and info chips,
  laid out with `flexDirection: 'row'`.
- Search area with an (uncontrolled) `TextInput` and informative placeholder.
- `ScrollView` with the **Shop by Category** title, intro text and an "exam week" note card.
- All styles live in `StyleSheet.create`; screen wrapped in `SafeAreaView`; all text is inside `<Text>`.
