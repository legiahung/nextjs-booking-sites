export type MenuItem = {
  id: string;
  category: string;
  name: string;
  desc: string;
  cents: number;
};

export const MENU: readonly MenuItem[] = [
  { id: "espresso", category: "Espresso", name: "Espresso", desc: "Double shot, today's house roast", cents: 220 },
  { id: "flat-white", category: "Espresso", name: "Flat white", desc: "Double shot, silky milk", cents: 340 },
  { id: "coconut-latte", category: "Espresso", name: "Coconut latte", desc: "Espresso, coconut milk, a little palm sugar", cents: 380 },
  { id: "ca-phe-sua-da", category: "Vietnamese", name: "Cà phê sữa đá", desc: "Phin-dripped robusta over ice with condensed milk", cents: 260 },
  { id: "salted-cream", category: "Vietnamese", name: "Salted cream coffee", desc: "Iced black coffee under a salty cream cap", cents: 320 },
  { id: "egg-coffee", category: "Vietnamese", name: "Egg coffee", desc: "Whipped egg yolk and sugar over strong coffee", cents: 360 },
  { id: "pour-over", category: "Brew", name: "Pour-over", desc: "Single origin, brewed to order", cents: 420 },
  { id: "cold-brew", category: "Brew", name: "Cold brew", desc: "Steeped 18 hours, served black", cents: 350 },
  { id: "banana-bread", category: "Food", name: "Banana bread", desc: "Baked here every morning", cents: 240 },
  { id: "croissant", category: "Food", name: "Ham and cheese croissant", desc: "Warmed in the oven", cents: 390 },
];

export const CATEGORIES = [...new Set(MENU.map((m) => m.category))];

export const MAX_QTY = 20;

export type Bean = { name: string; origin: string; notes: string; cents: number; roast: number };

export const BEANS: readonly Bean[] = [
  { name: "Da Lat Arabica", origin: "Washed · Lam Dong", notes: "Brown sugar, orange, cocoa", cents: 950, roast: 45 },
  { name: "Son La Catimor", origin: "Natural · Son La", notes: "Dried cherry, honey, spice", cents: 1050, roast: 60 },
  { name: "Ethiopia Guji", origin: "Washed · Oromia", notes: "Jasmine, peach, black tea", cents: 1400, roast: 30 },
  { name: "House espresso", origin: "Blend · VN + Brazil", notes: "Dark chocolate, hazelnut", cents: 850, roast: 80 },
];

// Single config for the site. Prices (`cents`) are in the currency's minor unit: 1/100 for USD, whole dong for VND.
export type Site = { currency: string; locale: string; htmlLang: string };
export const SITE: Site = { currency: "USD", locale: "en-US", htmlLang: "en" };

export const money = (n: number, site: Site = SITE) => {
  const f = new Intl.NumberFormat(site.locale, { style: "currency", currency: site.currency });
  return f.format(n / 10 ** f.resolvedOptions().maximumFractionDigits!);
};
