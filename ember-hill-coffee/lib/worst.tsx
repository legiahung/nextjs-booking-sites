// break-ui fixtures + dev-only toggle. Selected in app/page.tsx via ?data=demo|worst|empty|one|many.
import type { Bean, MenuItem, Site } from "./menu";

type DataSet = { menu: readonly MenuItem[]; categories: readonly string[]; beans: readonly Bean[]; site?: Site; initialBag?: Record<string, number> };

const VI = "Cà phê Việt Nam", MACHINE = "Pha máy & Specialty Brew", SEASON = "Theo mùa", CAKE = "Bánh ngọt";
const worstMenu: MenuItem[] = [
  { id: "w1", category: VI, name: "Cà phê muối kem phô mai Đà Lạt", desc: "Cà phê phin đậm đà, lớp kem muối phô mai béo ngậy, thêm một chút vỏ cam sần Đà Lạt rang nhẹ", cents: 45000 },
  { id: "w2", category: VI, name: "Bạc xỉu cốt dừa đá xay thêm trân châu đường đen", desc: "Sữa đặc, cốt dừa Bến Tre, cà phê ít, xay mịn cùng đá, phủ trân châu đường đen nấu tại quán", cents: 59000 },
  { id: "w3", category: VI, name: "Cà phê sữa đá", desc: "", cents: 25000 },
  { id: "w4", category: VI, name: "Ép", desc: "Ngắn", cents: 5000 },
  { id: "w5", category: VI, name: "Cold brew <b>cam sả</b> & tonic", desc: "Ủ lạnh 18 giờ, **không đường**, &amp; thêm lát cam", cents: 62000 },
  { id: "w6", category: VI, name: "Combo cà phê phin cho cả team (20 ly, giao tận nơi)", desc: "Hộp 20 ly phin giữ nhiệt kèm đường, sữa đặc và đá riêng cho từng người trong văn phòng", cents: 1250000 },
  { id: "w7", category: MACHINE, name: "Espresso Ethiopia Guji Natural Process Reserve Lot 7", desc: "Hương hoa nhài, đào chín, trà đen", cents: 78000 },
  { id: "w8", category: MACHINE, name: "Đặng Thị Ngọc Hân's signature flat white", desc: "Double shot, silky milk", cents: 68000 },
  { id: "w9", category: CAKE, name: "Bánh mì nướng bơ tỏi Đà Lạt phô mai kéo sợi", desc: "Nướng tại quán mỗi sáng", cents: 38000 },
];
const worstBeans: Bean[] = [
  { name: "Cà phê Robusta Honey Buôn Ma Thuột Đắk Lắk Reserve Lot 7", origin: "Honey · Nông trại Cầu Đất, Xã Xuân Trường, Thành phố Đà Lạt, Tỉnh Lâm Đồng", notes: "Sô cô la đen, hạt dẻ rang, mật ong rừng, một chút vỏ cam sần và gia vị ấm", cents: 1250000, roast: 100 },
  { name: "Mơ", origin: "Natural · Sơn La", notes: "", cents: 95000, roast: 0 },
  { name: "Ethiopia Guji Hambela Wamena Natural G1", origin: "Natural · Guji Zone, Oromia Region, Ethiopia", notes: "Jasmine, peach, black tea", cents: 1400000, roast: 30 },
  { name: "House espresso", origin: "Blend · VN + Brazil", notes: "Dark chocolate, hazelnut", cents: 850000, roast: 80 },
];
const everyQty20 = Object.fromEntries(worstMenu.map((m) => [m.id, 20]));

const manyMenu: MenuItem[] = Array.from({ length: 30 }, (_, i) => ({
  id: `m${i}`, category: "Espresso", name: `Drink number ${i + 1} with a believable long name`, desc: "Double shot, today's house roast", cents: 220 + i * 15,
}));

export const DATASETS: Record<string, DataSet> = {
  worst: { menu: worstMenu, categories: [VI, MACHINE, SEASON, CAKE], beans: worstBeans, site: { currency: "VND", locale: "vi-VN", htmlLang: "vi" }, initialBag: everyQty20 },
  empty: { menu: [], categories: [], beans: [] },
  one: { menu: [{ id: "o1", category: "Espresso", name: "Espresso", desc: "Double shot", cents: 220 }], categories: ["Espresso"], beans: [{ ...worstBeans[3], cents: 125000 }], initialBag: { o1: 1 } },
  many: { menu: manyMenu, categories: ["Espresso"], beans: [], initialBag: { m0: 1, m1: 1 } },
};

export function DataToggle({ active }: { active: string }) {
  return (
    <div style={{ position: "fixed", bottom: 12, left: "50%", transform: "translateX(-50%)", zIndex: 99, display: "flex", gap: 2, padding: 2, background: "#d4d4d8", borderRadius: 999, font: "12px system-ui,sans-serif" }}>
      {["demo", "worst", "empty", "one", "many"].map((k) => (
        <a key={k} href={`?data=${k}`} style={{ padding: "4px 9px", borderRadius: 999, textDecoration: "none", color: "#111", background: k === active ? "#fff" : "transparent" }}>{k}</a>
      ))}
    </div>
  );
}
