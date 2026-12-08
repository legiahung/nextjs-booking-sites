// Single source for the page, the components and /api/booking. Swap this file's content per client.
export type Category = string;

/** Prices are plain numbers; money() formats them for this site's currency and locale. */
export interface Site { currency: string; locale: string }
export const SITE: Site = { currency: "VND", locale: "vi-VN" };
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
  { id: "aroma-oil", cat: "Massage", name: "Massage tinh dầu", desc: "Vuốt chậm, đều tay. Bạn chọn tinh dầu sả chanh, oải hương hoặc gừng.", mins: 60, price: 390000 },
  { id: "hot-stone", cat: "Massage", name: "Massage đá nóng", desc: "Đá bazan ấm đặt dọc lưng, làm mềm những chỗ cứng ở lưng và vai.", mins: 90, price: 590000 },
  { id: "acupressure", cat: "Massage", name: "Bấm huyệt cổ truyền", desc: "Ấn mạnh vào các huyệt. Hợp với người vừa ngồi máy bay lâu.", mins: 60, price: 350000 },
  { id: "four-hand", cat: "Massage", name: "Massage bốn tay", desc: "Hai kỹ thuật viên làm cùng lúc, đều nhịp, chậm và sâu.", mins: 60, price: 750000 },
  { id: "lotus-facial", cat: "Da mặt", name: "Chăm sóc da mặt với sen", desc: "Làm sạch, tẩy da chết nhẹ rồi đắp mặt nạ sen mát lạnh.", mins: 60, price: 450000 },
  { id: "sun-repair", cat: "Da mặt", name: "Phục hồi da sau nắng", desc: "Nha đam và dưa leo làm dịu da sau một ngày ngoài biển.", mins: 45, price: 350000 },
  { id: "sea-salt", cat: "Toàn thân", name: "Tẩy da chết muối biển", desc: "Muối hạt mịn trộn dầu dừa, xong tắm lại bằng nước ấm.", mins: 45, price: 320000 },
  { id: "green-rice", cat: "Toàn thân", name: "Ủ cốm và mật ong", desc: "Cốm non trộn mật ong ủ khắp người, xong da mềm hẳn.", mins: 60, price: 420000 },
];

export const CATEGORIES: ("All" | Category)[] = ["All", "Massage", "Da mặt", "Toàn thân"];

export const PACKAGES: Pkg[] = [
  { id: "sea-breeze", name: "Gió biển", price: 790000, meta: "2 tiếng · 1 người", items: ["Ngâm chân, tẩy da chết chân", "Massage tinh dầu 60 phút", "Trà thảo mộc và trái cây"], pick: "Gói Gió biển" },
  { id: "day", name: "Một ngày ở Salt & Lotus", price: 1390000, meta: "4 tiếng · 1 người", items: ["Tẩy da chết toàn thân bằng muối biển", "Massage đá nóng 90 phút", "Chăm sóc da mặt với sen", "Ăn trưa trên sân thượng"], pick: "Gói Một ngày ở Salt & Lotus" },
  { id: "together", name: "Cho hai người", price: 2190000, meta: "3 tiếng · 2 người", items: ["Phòng riêng cho hai người", "Massage 90 phút cho cả hai", "Tắm bồn hoa, uống trà"], pick: "Gói Cho hai người" },
];

export const DEMO: Config = { site: SITE, treatments: TREATMENTS, categories: CATEGORIES, packages: PACKAGES };

export const bookingOptions = (c: Config): string[] => [...new Set([...c.packages.map((p) => p.pick), ...c.treatments.map((t) => t.name)])];

// 9:00, 9:30 ... 19:30
export const TIMES: string[] = Array.from({ length: 22 }, (_, i) => `${9 + Math.floor(i / 2)}:${i % 2 ? "30" : "00"}`);
