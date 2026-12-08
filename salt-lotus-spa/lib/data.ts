// Single source for the page, the components and /api/booking. Swap this file's content per client.
export type Category = string;

/** Prices are plain numbers; money() formats them for this site's currency and locale. */
export interface Site { currency: string; locale: string }
export const SITE: Site = { currency: "USD", locale: "en-US" };
export const money = (s: Site, n: number) =>
  new Intl.NumberFormat(s.locale, { style: "currency", currency: s.currency, minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(n);

export interface Treatment {
  id: string;
  cat: Category;
  name: string;
  desc: string;
  mins: number;
  price: number;
}

export interface Pkg {
  id: string;
  name: string;
  price: number;
  meta: string;
  items: string[];
  /** value preselected in the booking form's treatment select */
  pick: string;
}

export interface Config { site: Site; treatments: Treatment[]; categories: ("All" | Category)[]; packages: Pkg[] }

export const TREATMENTS: Treatment[] = [
  { id: "aroma-oil", cat: "Massage", name: "Aroma oil massage", desc: "Long, slow strokes with your choice of lemongrass, lavender or ginger oil.", mins: 60, price: 28 },
  { id: "hot-stone", cat: "Massage", name: "Hot-stone massage", desc: "Warm basalt stones melt tension in the back and shoulders.", mins: 90, price: 42 },
  { id: "acupressure", cat: "Massage", name: "Vietnamese acupressure", desc: "Firm pressure on traditional points. Good after a long flight.", mins: 60, price: 26 },
  { id: "four-hand", cat: "Massage", name: "Four-hand massage", desc: "Two therapists working in sync. Deep and unhurried.", mins: 60, price: 54 },
  { id: "lotus-facial", cat: "Face", name: "Lotus facial", desc: "Cleanse, gentle peel and a cooling lotus mask.", mins: 60, price: 32 },
  { id: "sun-repair", cat: "Face", name: "Sun-repair facial", desc: "Aloe and cucumber to calm skin after a day at the beach.", mins: 45, price: 26 },
  { id: "sea-salt", cat: "Body", name: "Sea-salt scrub", desc: "Fine salt and coconut oil, then a warm rinse.", mins: 45, price: 22 },
  { id: "green-rice", cat: "Body", name: "Green rice wrap", desc: "Young rice and honey wrap that leaves skin soft.", mins: 60, price: 30 },
];

export const CATEGORIES: ("All" | Category)[] = ["All", "Massage", "Face", "Body"];

export const PACKAGES: Pkg[] = [
  { id: "sea-breeze", name: "Sea breeze", price: 58, meta: "2 hours · 1 person", items: ["Foot soak and scrub", "60 min aroma massage", "Herbal tea and fruit"], pick: "Sea breeze package" },
  { id: "day", name: "Salt & Lotus day", price: 96, meta: "4 hours · 1 person", items: ["Sea-salt body scrub", "90 min hot-stone massage", "Lotus facial", "Lunch on the terrace"], pick: "Salt & Lotus day package" },
  { id: "together", name: "Together", price: 150, meta: "3 hours · 2 people", items: ["Private couple suite", "90 min massage for two", "Flower bath and tea"], pick: "Together package" },
];

export const DEMO: Config = { site: SITE, treatments: TREATMENTS, categories: CATEGORIES, packages: PACKAGES };

export const bookingOptions = (c: Config): string[] => [...new Set([...c.packages.map((p) => p.pick), ...c.treatments.map((t) => t.name)])];

// 9:00, 9:30 ... 19:30
export const TIMES: string[] = Array.from({ length: 22 }, (_, i) => `${9 + Math.floor(i / 2)}:${i % 2 ? "30" : "00"}`);
