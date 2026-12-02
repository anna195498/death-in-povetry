export type StoreName = "Kaspi.kz" | "Technodom" | "Mechta";

export interface StoreOffer {
  store: StoreName;
  price: number;
}

export interface Phone {
  id: string;
  model: string;
  brand: "Apple" | "Samsung" | "Xiaomi" | "Google" | "Nothing" | "POCO";
  storage: 128 | 256 | 512;
  tags: ("camera" | "gaming" | "battery" | "compact" | "flagship")[];
  specs: string;
  offers: StoreOffer[];
}

export interface EnrichedPhone extends Phone {
  bestPrice: number;
  bestStore: StoreName;
  avgPrice: number;
  savingsPercent: number;
  verdict: {
    label: string;
    type: "good" | "neutral" | "bad";
  };
}

export const RAW_PHONES: Phone[] = [
  {
    id: "1",
    model: "iPhone 15 Pro",
    brand: "Apple",
    storage: 256,
    tags: ["camera", "compact", "flagship"],
    specs: "6.1\" OLED 120Hz • A17 Pro • Камера 48 МП",
    offers: [
      { store: "Kaspi.kz", price: 549990 },
      { store: "Technodom", price: 619990 },
      { store: "Mechta", price: 609990 },
    ],
  },
  {
    id: "2",
    model: "Samsung Galaxy S24 Ultra",
    brand: "Samsung",
    storage: 256,
    tags: ["camera", "gaming", "flagship"],
    specs: "6.8\" AMOLED • Snapdragon 8 Gen 3 • S-Pen",
    offers: [
      { store: "Kaspi.kz", price: 519990 },
      { store: "Technodom", price: 599990 },
      { store: "Mechta", price: 589990 },
    ],
  },
  {
    id: "3",
    model: "Xiaomi 14T",
    brand: "Xiaomi",
    storage: 256,
    tags: ["camera", "gaming"],
    specs: "6.67\" 144Hz • Leica оптика • Dimensity 8300U",
    offers: [
      { store: "Kaspi.kz", price: 249990 },
      { store: "Technodom", price: 289990 },
      { store: "Mechta", price: 284990 },
    ],
  },
  {
    id: "4",
    model: "Google Pixel 8a",
    brand: "Google",
    storage: 128,
    tags: ["camera", "compact"],
    specs: "6.1\" OLED 120Hz • Tensor G3 • Лучшая камера до 250к",
    offers: [
      { store: "Kaspi.kz", price: 215000 },
      { store: "Technodom", price: 259990 },
      { store: "Mechta", price: 249990 },
    ],
  },
  {
    id: "5",
    model: "POCO F6 Pro",
    brand: "POCO",
    storage: 512,
    tags: ["gaming", "battery"],
    specs: "6.67\" WQHD+ • Snapdragon 8 Gen 2 • 120W зарядка",
    offers: [
      { store: "Kaspi.kz", price: 239990 },
      { store: "Technodom", price: 279990 },
      { store: "Mechta", price: 269990 },
    ],
  },
  {
    id: "6",
    model: "iPhone 13",
    brand: "Apple",
    storage: 128,
    tags: ["camera", "compact"],
    specs: "6.1\" Super Retina • A15 Bionic • Классика",
    offers: [
      { store: "Kaspi.kz", price: 279990 },
      { store: "Technodom", price: 299990 },
      { store: "Mechta", price: 294990 },
    ],
  },
  {
    id: "7",
    model: "Samsung Galaxy A55",
    brand: "Samsung",
    storage: 256,
    tags: ["battery", "camera"],
    specs: "6.6\" Super AMOLED • IP67 • Металлическая рамка",
    offers: [
      { store: "Kaspi.kz", price: 179990 },
      { store: "Technodom", price: 219990 },
      { store: "Mechta", price: 214990 },
    ],
  },
  {
    id: "8",
    model: "Nothing Phone (2a)",
    brand: "Nothing",
    storage: 256,
    tags: ["battery", "compact"],
    specs: "6.7\" AMOLED • Glyph подсветка • 5000 мАч",
    offers: [
      { store: "Kaspi.kz", price: 164990 },
      { store: "Technodom", price: 189990 },
      { store: "Mechta", price: 184990 },
    ],
  },
  {
    id: "9",
    model: "iPhone 16 Pro Max",
    brand: "Apple",
    storage: 256,
    tags: ["camera", "battery", "flagship"],
    specs: "6.9\" OLED • A18 Pro • Camera Control",
    offers: [
      { store: "Kaspi.kz", price: 689990 },
      { store: "Technodom", price: 749990 },
      { store: "Mechta", price: 749990 },
    ],
  },
  {
    id: "10",
    model: "Xiaomi Redmi Note 13 Pro+",
    brand: "Xiaomi",
    storage: 512,
    tags: ["camera", "battery"],
    specs: "6.67\" 1.5K • Камера 200 МП • IP68 • 120W",
    offers: [
      { store: "Kaspi.kz", price: 184990 },
      { store: "Technodom", price: 219990 },
      { store: "Mechta", price: 209990 },
    ],
  },
  {
    id: "11",
    model: "Google Pixel 9",
    brand: "Google",
    storage: 128,
    tags: ["camera", "compact", "flagship"],
    specs: "6.3\" Actua OLED • Tensor G4 • Gemini AI",
    offers: [
      { store: "Kaspi.kz", price: 379990 },
      { store: "Technodom", price: 429990 },
      { store: "Mechta", price: 419990 },
    ],
  },
  {
    id: "12",
    model: "Samsung Galaxy S23",
    brand: "Samsung",
    storage: 256,
    tags: ["compact", "camera", "gaming"],
    specs: "6.1\" Dynamic AMOLED • Snapdragon 8 Gen 2",
    offers: [
      { store: "Kaspi.kz", price: 289990 },
      { store: "Technodom", price: 339990 },
      { store: "Mechta", price: 329990 },
    ],
  },
  {
    id: "13",
    model: "POCO X6 Pro",
    brand: "POCO",
    storage: 512,
    tags: ["gaming"],
    specs: "6.67\" 120Hz • Dimensity 8300 Ultra • Топ за свои деньги",
    offers: [
      { store: "Kaspi.kz", price: 159990 },
      { store: "Technodom", price: 189990 },
      { store: "Mechta", price: 184990 },
    ],
  },
  {
    id: "14",
    model: "iPhone 15",
    brand: "Apple",
    storage: 128,
    tags: ["camera", "compact"],
    specs: "6.1\" Dynamic Island • A16 Bionic • USB-C",
    offers: [
      { store: "Kaspi.kz", price: 374990 },
      { store: "Technodom", price: 419990 },
      { store: "Mechta", price: 409990 },
    ],
  },
  {
    id: "15",
    model: "Xiaomi 14",
    brand: "Xiaomi",
    storage: 512,
    tags: ["compact", "camera", "flagship"],
    specs: "6.36\" LTPO OLED • Leica Summilux • 8 Gen 3",
    offers: [
      { store: "Kaspi.kz", price: 369990 },
      { store: "Technodom", price: 429990 },
      { store: "Mechta", price: 419990 },
    ],
  },
  {
    id: "16",
    model: "Samsung Galaxy S24 FE",
    brand: "Samsung",
    storage: 256,
    tags: ["camera", "battery"],
    specs: "6.7\" AMOLED • Exynos 2400e • Galaxy AI",
    offers: [
      { store: "Kaspi.kz", price: 299990 },
      { store: "Technodom", price: 319990 },
      { store: "Mechta", price: 314990 },
    ],
  },
  {
    id: "17",
    model: "Nothing Phone (2)",
    brand: "Nothing",
    storage: 256,
    tags: ["flagship", "gaming"],
    specs: "6.7\" LTPO OLED • Snapdragon 8+ Gen 1",
    offers: [
      { store: "Kaspi.kz", price: 269990 },
      { store: "Technodom", price: 299990 },
      { store: "Mechta", price: 289990 },
    ],
  },
  {
    id: "18",
    model: "iPhone 14",
    brand: "Apple",
    storage: 128,
    tags: ["compact"],
    specs: "6.1\" OLED • A15 Bionic (5-core GPU)",
    offers: [
      { store: "Technodom", price: 349990 },
      { store: "Mechta", price: 344990 },
      { store: "Kaspi.kz", price: 339990 },
    ],
  },
  {
    id: "19",
    model: "Samsung Galaxy A35",
    brand: "Samsung",
    storage: 128,
    tags: ["battery"],
    specs: "6.6\" 120Hz • 5000 мАч • Стеклянный корпус",
    offers: [
      { store: "Kaspi.kz", price: 134990 },
      { store: "Technodom", price: 159990 },
      { store: "Mechta", price: 154990 },
    ],
  },
  {
    id: "20",
    model: "Xiaomi Poco M6 Pro",
    brand: "POCO",
    storage: 256,
    tags: ["battery"],
    specs: "6.67\" AMOLED 120Hz • OIS камера • 67W",
    offers: [
      { store: "Mechta", price: 109990 },
      { store: "Technodom", price: 112990 },
      { store: "Kaspi.kz", price: 108990 },
    ],
  },
];

export function getEnrichedPhones(): EnrichedPhone[] {
  return RAW_PHONES.map((phone) => {
    const sortedOffers = [...phone.offers].sort((a, b) => a.price - b.price);
    const best = sortedOffers[0];
    const avgPrice =
      phone.offers.reduce((acc, o) => acc + o.price, 0) / phone.offers.length;

    const savingsPercent = Math.round(
      ((avgPrice - best.price) / avgPrice) * 100
    );

    let verdict: EnrichedPhone["verdict"];
    if (savingsPercent >= 8) {
      verdict = {
        label: `Выгодно (−${savingsPercent}% от рынка)`,
        type: "good",
      };
    } else if (savingsPercent >= 4) {
      verdict = {
        label: `Норм цена (−${savingsPercent}% от рынка)`,
        type: "neutral",
      };
    } else {
      verdict = {
        label: `Переплата (разница всего ${savingsPercent}%)`,
        type: "bad",
      };
    }

    return {
      ...phone,
      bestPrice: best.price,
      bestStore: best.store,
      avgPrice,
      savingsPercent,
      verdict,
    };
  });
}
