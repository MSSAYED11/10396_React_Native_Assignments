# CampusStore 🎒

A mobile **campus-essentials browsing app** built with Expo, React Native and TypeScript.
Students can explore stationery, snacks, study gear, bottles and room essentials available
at the campus store. It is a browsing interface only: there is no cart or checkout.

## Run it

```bash
npm install
npx expo start        # press a (Android), i (iOS) or scan the QR code with Expo Go
npx tsc --noEmit      # type-check
npx expo lint         # lint
```

To open the invalid-category route on a device, type `/category/999` after the dev-server URL
(e.g. `exp://<your-ip>:8081/--/category/999`). On web, visit `http://localhost:8081/category/999`.

## Milestones

| Tag | Milestone |
|---|---|
| `assignment-1` | Static Home shell |
| `assignment-2` | Controlled search + reusable category grid |
| `assignment-3` | Stack + Tabs + dynamic category detail screen |
| `assignment-4` | Typed products + category filtering + reusable product card |
| `assignment-5` | FlatList product catalog + empty/invalid states + final polish |

## Screenshots

| Home + search preview | Category (FlatList) | Valid empty category | Invalid category | Explore |
|---|---|---|---|---|
| ![Home](docs/screenshots/01-home-search.png) | ![Category](docs/screenshots/02-category-products.png) | ![Empty](docs/screenshots/03-empty-category.png) | ![Not found](docs/screenshots/04-category-not-found.png) | ![Explore](docs/screenshots/05-explore.png) |

*Captured from the web build at phone size (390 × 844). On Android and iOS the bottom bar is the native tab bar.*

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)  — native tabs, Stack header hidden
│   ├── Home  /           (tabs)/index.tsx
│   │     search (controlled) → "Searching for: …" preview
│   │     categories.map → CategoryCard → onPress(category)
│   │           └── router.push({ pathname: '/category/[id]', params: { id } })
│   └── Explore  /explore (tabs)/explore.tsx
│         store info + aisle list → router.push('/category/[id]')
└── category/[id]  — pushed on top of the tabs, Back returns
      useLocalSearchParams → id
      categories.find  → category | undefined
      products.filter  → Product[]
      ├── category found, products > 0  → FlatList (2 columns) of ProductCard
      ├── category found, products = 0  → ListEmptyComponent ("Restocking soon")
      └── category undefined            → "Category not found" view
      ProductCard ADD → Alert "Cart coming soon" (no cart state)
```

## Folder tree

```text
src/
  app/
    _layout.tsx           # root Stack
    (tabs)/
      _layout.tsx         # native tabs (AppTabs)
      index.tsx           # Home
      explore.tsx         # Explore / store guide
    category/
      [id].tsx            # one dynamic screen for every category
  components/
    CategoryCard.tsx      # reusable category tile (typed props + onPress)
    ProductCard.tsx       # reusable product card (typed props + onAdd)
    app-tabs.tsx          # template native tab navigator (+ app-tabs.web.tsx)
    …                     # other Expo template helpers
  data/
    categories.ts         # Category type + 6 categories
    products.ts           # Product type + 16 products
```

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // must equal an existing Category.id
  name: string;
  price: number;      // numeric; "₹" is added in the UI
  quantity: string;   // pack size, e.g. "750 ml", not a cart count
  image: string;
};

// Component props
type CategoryCardProps = { category: Category; onPress: (category: Category) => void };
type ProductCardProps  = { product: Product;   onAdd:   (product: Product) => void };
```

| Category (id) | Products |
|---|---|
| Stationery (1) | 4 |
| Snacks (2) | 3 |
| Study Gear (3) | 3 |
| Bottles & Mugs (4) | 4 |
| Room Essentials (5) | 2 |
| Campus Merch (6) | 0 (the intentional valid-but-empty category) |

## Test scenarios

| # | Steps | Expected |
|---|---|---|
| 1 | Launch app | Home shows header, location row, search and 6 category cards. No crash. |
| 2 | Type `  notebook ` in search | ✕ button appears; preview reads `Searching for: notebook` (trimmed). |
| 3 | Type only spaces | ✕ appears, but no preview (trim is empty). |
| 4 | Tap ✕ | Input clears; ✕ and preview disappear. |
| 5 | Tap each of the 6 category cards | Header title matches the card, and only that category's products appear. |
| 6 | Open Stationery | 4 products in 2 columns, header shows "4 products available". |
| 7 | Open Snacks (odd count) | Third card sits alone at half width, same size as the others. |
| 8 | Tap ADD on any product | Alert names *that* product and says the cart is coming soon. Nothing else changes. |
| 9 | Open Campus Merch | Header shows "0 products available" plus the "Restocking soon" empty message. |
| 10 | Open `/category/999` | Title "Category", "Category not found" view, and a Back to Home button that works. |
| 11 | Press Back from a category | Returns to the screen it was opened from, with tabs visible. |
| 12 | Switch Home ↔ Explore tabs | Both work; Explore aisle rows open the same category screen. |
| 13 | Turn off network, reopen app | Image tiles show a text fallback; the layout stays readable. |
| 14 | Small phone / scroll | Home and category lists scroll; text stays readable. |
| 15 | `npx tsc --noEmit` | No type errors. |

## Change summary

### Assignment 1 — Static Home shell
- Replaced the template home screen with the CampusStore Home.
- Header with app name, tagline *"Ready for your next class"*, campus location and info chips,
  laid out with `flexDirection: 'row'`.
- Search area with an (uncontrolled) `TextInput` and informative placeholder.
- `ScrollView` with the **Shop by Category** title, intro text and an "exam week" note card.
- All styles live in `StyleSheet.create`; the screen is wrapped in `SafeAreaView`; all text is inside `<Text>`.

### Assignment 2 — Interactive Home + data-driven categories
- Search is now **controlled**: `searchQuery` state drives `value` / `onChangeText`.
- A ✕ clear button appears only while the input is non-empty.
- The `Searching for: …` preview appears only when `searchQuery.trim()` is non-empty (no filtering yet).
- New `src/data/categories.ts` exports the `Category` type and 6 campus categories.
- New reusable `src/components/CategoryCard.tsx` (typed `category` + `onPress` props, accessible
  `Pressable`, `Image`, and a letter-tile fallback if the image fails to load).
- Home renders `categories.map(...)` with `key={category.id}` into a 3-column `flexWrap` grid.
- Tapping a card shows an `Alert` with that category's name.

### Assignment 3 — Category navigation
- Root `src/app/_layout.tsx` is now a **Stack**; the `(tabs)` group's Stack header is hidden.
- New `src/app/(tabs)/_layout.tsx` keeps the template's native tabs (`AppTabs`); Home and Explore
  moved into `(tabs)/`.
- Category tap now calls `router.push({ pathname: '/category/[id]', params: { id } })` instead of showing an alert.
- New single dynamic screen `src/app/category/[id].tsx`: typed `useLocalSearchParams`,
  `categories.find(...)`, header title `category?.name ?? 'Category'`, and a
  "Products coming next" placeholder.
- Unknown IDs (e.g. `/category/999`) show a **Category not found** view with a Back to Home button.

### Assignment 4 — Product data and reusable cards
- New `src/data/products.ts`: `Product` type and **16 campus products** across 5 categories
  (2–4 each). Every `categoryId` matches a real `Category.id`; prices are numbers.
  *Campus Merch* (id `6`) intentionally has no products yet.
- New reusable `src/components/ProductCard.tsx` with typed `product` + `onAdd` props: image
  (with fallback), name (max 2 lines), pack size, `₹` price and an **ADD** button.
- Category screen uses `products.filter(p => p.categoryId === id)` and renders the result with
  `ScrollView` + `map` (`key={product.id}`) in a two-column wrap, plus a product count.
- ADD shows a product-specific "Cart coming soon" alert. There is no cart state.
- Unknown-category handling is unchanged.

### Assignment 5 — Complete browsing experience
- Category products now render in a **`FlatList`**: `data={categoryProducts}`,
  `renderItem={({ item }) => …}`, `keyExtractor={item => item.id}`, `numColumns={2}` and
  `columnWrapperStyle` for consistent two-column rows (a lone last card stays half width).
- `ListHeaderComponent` shows the category thumbnail, title and product count.
- `ListEmptyComponent` explains a **valid** category with zero products (Campus Merch).
- An **invalid** ID still shows the separate "Category not found" view outside the FlatList.
- The Explore tab is now a campus store guide (hours, pickup point, aisle list with product counts)
  instead of the Expo template page.
- The 6 category images are now CampusStore's own images, stored in `assets/images/categories/`.
  They still load as web URLs (`source={{ uri }}`) from this GitHub repo, so they appear once the
  repo is pushed and public. Until then the cards show their letter-tile fallback.
- README now covers the navigation flow, folder tree, models, test scenarios and screenshots.
