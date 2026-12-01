export type Category = {
  id: string;
  name: string;
  image: string;
};

// Category images live in this repo (assets/images/categories) and load from GitHub as
// normal web URLs, so the Image component still uses source={{ uri: ... }}.
const IMAGE_BASE =
  'https://raw.githubusercontent.com/MSSAYED11/10396_React_Native_Assignments/main/campusstore-mobile/assets/images/categories';

export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: `${IMAGE_BASE}/stationery.jpg` },
  { id: '2', name: 'Snacks', image: `${IMAGE_BASE}/snacks.jpg` },
  { id: '3', name: 'Study Gear', image: `${IMAGE_BASE}/study-gear.jpg` },
  { id: '4', name: 'Bottles & Mugs', image: `${IMAGE_BASE}/bottles-mugs.jpg` },
  { id: '5', name: 'Room Essentials', image: `${IMAGE_BASE}/room-essentials.jpg` },
  { id: '6', name: 'Campus Merch', image: `${IMAGE_BASE}/campus-merch.jpg` },
];
