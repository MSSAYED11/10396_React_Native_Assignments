export type Product = {
  id: string;
  categoryId: string; // links to Category.id in categories.ts
  name: string;
  price: number; // numeric in data; the ₹ symbol is added in the UI
  quantity: string; // pack size, not a cart count
  image: string;
};

const img = (photoId: string) =>
  `https://images.unsplash.com/photo-${photoId}?w=400&h=400&fit=crop`;

// Category '6' (Campus Merch) intentionally has no products yet: it is the
// "valid category with an empty catalog" case.
export const products: Product[] = [
  // 1 — Stationery
  {
    id: 'p1',
    categoryId: '1',
    name: 'A5 Ruled Notebook, 200 Pages',
    price: 85,
    quantity: '1 notebook',
    image: img('1484480974693-6ca0a78fb36b'),
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Smooth Gel Pens – Blue & Black',
    price: 60,
    quantity: 'Pack of 5',
    image: img('1583485088034-697b5bc54ccd'),
  },
  {
    id: 'p3',
    categoryId: '1',
    name: 'Colour Pencils for Lab Diagrams',
    price: 120,
    quantity: '24 shades',
    image: img('1513542789411-b6a5d4f31634'),
  },
  {
    id: 'p4',
    categoryId: '1',
    name: 'Washi Tape & Mini Scissors Kit',
    price: 149,
    quantity: '6 rolls + scissors',
    image: img('1452860606245-08befc0ff44b'),
  },

  // 2 — Snacks
  {
    id: 'p5',
    categoryId: '2',
    name: 'Masala Potato Chips',
    price: 20,
    quantity: '52 g',
    image: img('1599490659213-e2b9527bd087'),
  },
  {
    id: 'p6',
    categoryId: '2',
    name: 'Choco-chip Cookies',
    price: 45,
    quantity: '150 g',
    image: img('1558961363-fa8fdf82db35'),
  },
  {
    id: 'p7',
    categoryId: '2',
    name: 'Dark Chocolate for Exam Nights',
    price: 99,
    quantity: '80 g',
    image: img('1511381939415-e44015466834'),
  },

  // 3 — Study Gear
  {
    id: 'p8',
    categoryId: '3',
    name: 'Over-ear Study Headphones',
    price: 799,
    quantity: '1 unit',
    image: img('1505740420928-5e560c06d30e'),
  },
  {
    id: 'p9',
    categoryId: '3',
    name: 'LED Desk Lamp with Neck Clip',
    price: 649,
    quantity: '1 unit',
    image: img('1507473885765-e6ed057f782c'),
  },
  {
    id: 'p10',
    categoryId: '3',
    name: 'Hardbound Lab Record Book',
    price: 110,
    quantity: '1 book',
    image: img('1517842645767-c639042777db'),
  },

  // 4 — Bottles & Mugs
  {
    id: 'p11',
    categoryId: '4',
    name: 'Insulated Steel Bottle',
    price: 449,
    quantity: '750 ml',
    image: img('1602143407151-7111542de6e8'),
  },
  {
    id: 'p12',
    categoryId: '4',
    name: 'Gym Shaker Bottle',
    price: 249,
    quantity: '600 ml',
    image: img('1610824352934-c10d87b700cc'),
  },
  {
    id: 'p13',
    categoryId: '4',
    name: 'Ceramic Hostel Coffee Mug',
    price: 179,
    quantity: '350 ml',
    image: img('1514228742587-6b1558fcca3d'),
  },
  {
    id: 'p14',
    categoryId: '4',
    name: 'Packaged Drinking Water',
    price: 20,
    quantity: '1 L',
    image: img('1523362628745-0c100150b504'),
  },

  // 5 — Room Essentials
  {
    id: 'p15',
    categoryId: '5',
    name: 'Soft Hostel Pillow',
    price: 399,
    quantity: '1 pillow',
    image: img('1584100936595-c0654b55a2e2'),
  },
  {
    id: 'p16',
    categoryId: '5',
    name: 'Single Bedsheet Set',
    price: 549,
    quantity: '1 sheet + 1 cover',
    image: img('1540518614846-7eded433c457'),
  },
];
