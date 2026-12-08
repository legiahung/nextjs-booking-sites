// Dev-only fixtures for the break-ui toggle (same Config shape as lib/data.ts). Never imported by the API route.
import { CATEGORIES, DEMO, PACKAGES, TREATMENTS, type Config, type Pkg, type Treatment } from "./data";

export const KEYS = ["demo", "worst", "empty", "one", "many"] as const;
export type Key = (typeof KEYS)[number];

const vn = { currency: "VND", locale: "vi-VN" };
const T = (id: string, cat: string, name: string, desc: string, mins: number, price: number): Treatment => ({ id, cat, name, desc, mins, price });
const P = (id: string, name: string, price: number, meta: string, items: string[]): Pkg => ({ id, name, price, meta, items, pick: name + " package" });

// Massage has 8, Face 1, Body 0
const worstT: Treatment[] = [
  T("w1", "Massage", "Massage đá nóng kết hợp tinh dầu sả chanh và tẩy tế bào chết toàn thân", "Đá bazan nóng được đặt dọc cột sống, sau đó xoa bóp bằng tinh dầu sả chanh và gừng tươi nhằm giải tỏa căng cơ vùng lưng, vai, gáy cho người làm việc văn phòng nhiều giờ liền.", 150, 1250000),
  T("w2", "Massage", "Xoa bóp bấm huyệt", "Bấm huyệt cổ truyền.", 60, 450000),
  T("w3", "Massage", "Massage Thụy Điển trị liệu chuyên sâu", "Áp lực mạnh, phù hợp sau chuyến bay dài.", 90, 12500000),
  T("w4", "Massage", "Four-hand massage", "Two therapists working in sync. Deep and unhurried.", 60, 1490000),
  T("w5", "Face", "Chăm sóc da mặt", "Làm sạch, tẩy da chết nhẹ, đắp mặt nạ sen.", 75, 690000),
  ...[1, 2, 3, 4].map((i) => T(`w-r${i}`, "Massage", `Liệu trình thư giãn số ${i}`, "Liệu trình theo yêu cầu.", i * 30, 380000 * i)),
];
const worstP: Pkg[] = [
  P("wp1", "Gói trọn ngày thư giãn Salt & Lotus dành cho hai người", 12500000, "4 tiếng · 2 người · đã gồm ăn trưa và đồ uống", [
    "Tẩy tế bào chết toàn thân bằng muối biển và dầu dừa", "Massage đá nóng kết hợp tinh dầu sả chanh 90 phút", "Chăm sóc da mặt bằng sen", "Ngâm chân thảo mộc", "Bồn tắm hoa", "Bữa trưa trên sân thượng", "Trà gừng và trái cây theo mùa", "Khăn và áo choàng riêng", "Gửi xe miễn phí", "Phòng riêng cho cặp đôi", "Quà tặng tinh dầu mini", "Ảnh lưu niệm", "Nước ép", "Đưa đón sân bay"]),
  P("wp2", "Sea breeze", 58, "2 giờ · 1 người", ["Ngâm chân", "Massage"]),
  P("wp3", "Gói", 1250000, "1 giờ", []),
];
const names = ["Hot-stone", "Aroma", "Lotus", "Sea-salt", "Green rice", "Ginger", "Coconut", "Jade", "Pearl", "Bamboo"];
const manyT: Treatment[] = Array.from({ length: 25 }, (_, i) => ({ id: `m${i}`, cat: ["Massage", "Face", "Body"][i % 3], name: `${names[i % 10]} ritual ${i + 1}`, desc: TREATMENTS[i % 8].desc, mins: 45 + (i % 4) * 15, price: 20 + i }));

export const DATASETS: Record<Key, Config> = {
  demo: DEMO,
  worst: { site: vn, treatments: worstT, categories: CATEGORIES, packages: worstP },
  empty: { site: DEMO.site, treatments: [], categories: CATEGORIES, packages: [] },
  one: { site: DEMO.site, treatments: [TREATMENTS[0]], categories: CATEGORIES, packages: [{ ...PACKAGES[0], items: [PACKAGES[0].items[0]] }] },
  many: { site: DEMO.site, treatments: manyT, categories: CATEGORIES, packages: [0, 1, 2].map((i) => ({ ...PACKAGES[1], id: `mp${i}`, name: PACKAGES[1].name + " " + i, pick: PACKAGES[1].pick + i })) },
};
