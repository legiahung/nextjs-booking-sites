// The one config for the page, the booking card (client) and /api/booking (server).
// Plain data only (no functions) so it can cross from server to client component.
export type Service = { name: string; desc: string; price: string; icon: string };
export type Faq = { q: string; a: string; open?: boolean };
export type Taken = { kind: "sample" } | { kind: "fixed"; byWeekday: Record<number, string[] | "all"> };
export type Config = {
  services: readonly Service[];
  emergency?: string; // extra option in the select, after the services
  faq: readonly Faq[];
  weekdays: string[]; // short labels, Sunday first
  weekdaysLong: string[]; // for aria-label
  hours: ([number, number] | null)[]; // open/close hour by weekday, Sunday first; null = closed
  step: number; // minutes per slot
  dayCount: number; // day chips shown
  taken: Taken;
  strings: { fullyBooked: string; closed: string };
};

export const NAME_MAX = 80, PHONE_MAX = 30; // server caps, mirrored as maxLength on the inputs

export const DEMO: Config = {
  services: [
    { name: "Khám và lấy cao răng", desc: "Khám tổng quát, cạo vôi, đánh bóng và chỉ cách chải răng cho đúng.", price: "300.000 ₫", icon: "stethoscope" },
    { name: "Trám răng", desc: "Trám composite cùng màu, chọn đúng tông răng của bạn.", price: "từ 400.000 ₫", icon: "t-dental" },
    { name: "Tẩy trắng răng", desc: "Một buổi tại phòng khám, trắng lên tới 6 tông.", price: "2.500.000 ₫", icon: "smile" },
    { name: "Niềng răng trong suốt", desc: "Khay gần như không nhìn thấy, 6 tuần tái khám một lần.", price: "từ 35.000.000 ₫", icon: "scan-face" },
    { name: "Điều trị tủy", desc: "Giữ lại chiếc răng bị viêm nặng, thường xong trong một hoặc hai buổi.", price: "từ 1.500.000 ₫", icon: "t-dental-broken" },
    { name: "Cấy ghép implant", desc: "Trụ titanium và mão sứ thay cho chiếc răng đã mất.", price: "từ 18.000.000 ₫", icon: "shield-plus" },
  ],
  emergency: "Đau răng (cần khám gấp)",
  faq: [
    { q: "Lấy cao răng có đau không?", a: "Phần lớn chỉ thấy rung và hơi ê. Nướu bạn nhạy cảm thì cứ nói, bác sĩ bôi thuốc tê trước rồi mới làm.", open: true },
    { q: "Đang đau răng thì hôm nay đến khám được không?", a: "Được. Ngày nào phòng khám cũng giữ hai suất khám gấp. Bạn gọi trước 11 giờ để giữ chỗ." },
    { q: "Phòng khám có khám cho trẻ em không?", a: "Có, từ 3 tuổi. Lần đầu chủ yếu để bé làm quen với ghế nha." },
    { q: "Có trả góp được không?", a: "Điều trị trên 5.000.000 ₫ thì bạn chia ra trả trong 3 hoặc 6 tháng, không mất thêm phí." },
  ],
  weekdays: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
  weekdaysLong: ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"],
  hours: [null, [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 14]],
  step: 30,
  dayCount: 6,
  // sample availability: a few slots taken, seeded by day of month so it looks stable
  taken: { kind: "sample" },
  strings: { fullyBooked: "Ngày này kín lịch rồi, bạn chọn ngày khác nhé.", closed: "nghỉ" },
};

export const optionsOf = (c: Config) => [...c.services.map((s) => s.name), ...(c.emergency ? [c.emergency] : [])];

const clock = (h: number) => `${Math.floor(h)}:${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;

export const slotsFor = (c: Config, weekday: number) => {
  const h = c.hours[weekday], a: string[] = [];
  if (h) for (let m = h[0] * 60; m < h[1] * 60; m += c.step) a.push(clock(m / 60));
  return a;
};

export const isTaken = (c: Config, dayOfMonth: number, weekday: number, t: string) => {
  if (c.taken.kind === "fixed") {
    const k = c.taken.byWeekday[weekday];
    return k === "all" || !!k?.includes(t);
  }
  return (dayOfMonth * 7 + t.length * 3 + parseInt(t)) % 5 === 0;
};

// "Mon–Fri 8:00–20:00" / "Sat 8:00–14:00 · Sun closed": runs of weekdays with equal hours, Monday first
export function hoursLines(c: Config) {
  const order = [1, 2, 3, 4, 5, 6, 0], runs: { from: number; to: number; h: Config["hours"][number] }[] = [];
  for (const d of order) {
    const h = c.hours[d], last = runs[runs.length - 1];
    if (last && String(last.h) === String(h)) last.to = d;
    else runs.push({ from: d, to: d, h });
  }
  const g = runs.map((r) => `${c.weekdays[r.from]}${r.to === r.from ? "" : "–" + c.weekdays[r.to]} ${r.h ? `${clock(r.h[0])}–${clock(r.h[1])}` : c.strings.closed}`);
  return [g[0], g.slice(1).join(" · ")].filter(Boolean);
}

export const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// next dayCount open days starting tomorrow
export function nextDays(c: Config, from = new Date()) {
  const days: Date[] = [];
  for (let k = 0; days.length < c.dayCount && k < 60; k++) {
    const x = new Date(from.getFullYear(), from.getMonth(), from.getDate() + k + 1);
    if (c.hours[x.getDay()]) days.push(x);
  }
  return days;
}

export type Booking = { service: string; date: string; time: string; name: string; phone: string };
