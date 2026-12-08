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
    { name: "Check-up and cleaning", desc: "Exam, scale and polish, advice on brushing.", price: "$25", icon: "stethoscope" },
    { name: "Fillings", desc: "Tooth-coloured composite, matched to your shade.", price: "from $30", icon: "t-dental" },
    { name: "Whitening", desc: "In-clinic session, up to 6 shades lighter.", price: "$180", icon: "smile" },
    { name: "Clear aligners", desc: "Nearly invisible trays, check-ins every 6 weeks.", price: "from $1,400", icon: "scan-face" },
    { name: "Root canal", desc: "Saves a badly infected tooth in one or two visits.", price: "from $120", icon: "t-dental-broken" },
    { name: "Implants", desc: "A titanium root and crown to replace a lost tooth.", price: "from $900", icon: "shield-plus" },
  ],
  emergency: "Tooth pain (emergency)",
  faq: [
    { q: "Does a cleaning hurt?", a: "Most people feel pressure and a little vibration. If your gums are sensitive, tell us and we use a numbing gel first.", open: true },
    { q: "Can I come in with tooth pain today?", a: "Yes. We keep two emergency slots every day. Call before 11:00 to get one." },
    { q: "Do you see children?", a: "From age 3. The first visit for a child is mostly getting used to the chair." },
    { q: "Can I pay in instalments?", a: "For treatments over $300, you can split the cost over 3 or 6 months at no extra charge." },
  ],
  weekdays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  weekdaysLong: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  hours: [null, [8, 20], [8, 20], [8, 20], [8, 20], [8, 20], [8, 14]],
  step: 30,
  dayCount: 6,
  // sample availability: a few slots taken, seeded by day of month so it looks stable
  taken: { kind: "sample" },
  strings: { fullyBooked: "Fully booked, please pick another day.", closed: "closed" },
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
