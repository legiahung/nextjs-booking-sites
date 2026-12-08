// break-ui fixtures, same shape as DEMO in lib/booking.ts. Dev only: app/page.tsx and the API pick one
// from ?data= / the x-data header, and only when NODE_ENV !== "production".
import { DEMO, type Config, type Faq, type Service } from "./booking";

const span = (from: number, to: number, step = 30) => {
  const a: string[] = [];
  for (let m = from * 60; m < to * 60; m += step) a.push(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`);
  return a;
};

const vi: Service[] = [
  { name: "Bọc răng sứ thẩm mỹ toàn hàm Cercon HT", desc: "Mài răng, lấy dấu kỹ thuật số, răng tạm đẹp trong thời gian chờ và bảo hành 10 năm cho từng răng sứ.", price: "từ 45.000.000 ₫", icon: "smile" },
  { name: "Niềng răng mắc cài sứ tự buộc", desc: "Phác đồ cá nhân hóa, tái khám mỗi 4 đến 6 tuần, bao gồm khí cụ duy trì sau niềng.", price: "từ 38.000.000 ₫", icon: "scan-face" },
  { name: "Khám và tư vấn tổng quát", desc: "Chụp X-quang kỹ thuật số, lập kế hoạch điều trị bằng văn bản.", price: "Miễn phí", icon: "stethoscope" },
  { name: "Cạo vôi răng", desc: "Làm sạch và đánh bóng.", price: "500.000 ₫", icon: "t-dental" },
  { name: "Điều trị tủy răng hàm nhiều chân", desc: "Điều trị dưới kính hiển vi, thường hoàn tất trong một đến hai buổi hẹn.", price: "từ 1.500.000 ₫", icon: "t-dental-broken" },
  { name: "Cấy ghép implant Straumann (Thụy Sĩ)", desc: "Trụ titanium và răng sứ trên implant, bảo hành trọn đời cho trụ.", price: "từ 28.000.000 ₫", icon: "shield-plus" },
];
const viFaq: Faq[] = [
  { q: "Bọc răng sứ toàn hàm có làm tôi bị ê buốt kéo dài, và sau bao lâu thì tôi có thể ăn nhai bình thường trở lại?", a: "Bạn có thể ê nhẹ vài ngày đầu, nhất là với đồ nóng lạnh. Bác sĩ gây tê tại chỗ nên trong lúc làm bạn không đau. Thông thường sau 24 đến 48 giờ bạn ăn nhai bình thường, nhưng nên tránh đồ quá cứng và quá dai trong tuần đầu. Nếu tình trạng ê buốt kéo dài quá một tuần, bạn hãy gọi ngay để được kiểm tra khớp cắn và điều chỉnh lại.", open: true },
  { q: "Có trả góp được không?", a: "Có. Với điều trị trên 10.000.000 ₫ bạn được chia thành 3 hoặc 6 kỳ, không lãi suất." },
  { q: "Phòng khám mở cửa lúc nào?", a: "Từ 7:00 đến 21:00 mỗi ngày, kể cả Chủ Nhật." },
];

const vn: Config = {
  ...DEMO,
  services: vi,
  emergency: "Đau răng cấp cứu (khám ngay trong ngày)",
  faq: viFaq,
  weekdays: ["CN", "T2", "T3", "T4", "T5", "T6", "T7"],
  weekdaysLong: ["Chủ Nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"],
  hours: Array(7).fill([7, 21]),
  strings: { fullyBooked: "Đã kín lịch, vui lòng chọn ngày khác.", closed: "nghỉ" },
};
const all = span(7, 21);

const many = (n: number): Service[] => Array.from({ length: n }, (_, i) => ({ ...DEMO.services[i % 6], name: `${DEMO.services[i % 6].name} ${i + 1}` }));

export const DATASETS: Record<string, Config> = {
  demo: DEMO,
  worst: {
    ...vn,
    // Sunday fully booked, Monday one slot left (17:30), Tuesday mostly booked
    taken: { kind: "fixed", byWeekday: { 0: "all", 1: all.filter((t) => t !== "17:30"), 2: all.filter((_, i) => i % 3 !== 0) } },
  },
  empty: { ...vn, services: [], emergency: undefined, faq: [], hours: Array(7).fill(null), dayCount: 0 },
  one: { ...vn, services: [vi[2]], emergency: undefined, faq: [viFaq[1]], hours: Array(7).fill([9, 9.5]), dayCount: 1 },
  many: {
    ...DEMO,
    services: many(40),
    faq: Array.from({ length: 14 }, (_, i) => ({ q: `${DEMO.faq[i % 4].q} (${i + 1})`, a: DEMO.faq[i % 4].a })),
    hours: [[6, 22], ...Array(6).fill([6, 22])],
    step: 15,
  },
};
