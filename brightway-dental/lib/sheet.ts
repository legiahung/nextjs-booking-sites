// Owner-edited services and prices: SERVICES_SHEET is a Google Sheet link ("anyone with the link can view").
// Columns: Name, Description, Price (free text such as "from $30"), Icon (optional).
// Unset, unreachable or empty → lib/booking.ts, so the page never breaks. Hours and FAQ stay in lib/booking.ts.
// shortcut: if Google is down when the page refreshes, it shows the lib/ prices until the next refresh; keep a last-good copy (Vercel KV) if a client ever sees this.
import { DEMO, type Config, type Service } from "./booking";
import { fetchSheet, pick } from "./csv";

const ICONS = ["stethoscope", "t-dental", "smile", "scan-face", "t-dental-broken", "shield-plus"];

export async function loadConfig(): Promise<Config> {
  const link = process.env.SERVICES_SHEET;
  if (!link) return DEMO;
  try {
    const seen = new Set<string>();
    const services: Service[] = (await fetchSheet(link))
      .map((r) => {
        const icon = pick(r, "icon", "biểu tượng").toLowerCase();
        return {
          name: pick(r, "name", "tên", "dịch vụ").slice(0, 120),
          desc: pick(r, "description", "mô tả").slice(0, 400),
          price: pick(r, "price", "giá").slice(0, 40),
          icon: ICONS.includes(icon) ? icon : "t-dental",
        };
      })
      .filter((s) => s.name && s.price && !seen.has(s.name) && !!seen.add(s.name));
    if (services.length) return { ...DEMO, services };
    throw new Error("no rows with a name and a price");
  } catch (e) {
    console.warn(`[sheet] services: ${e instanceof Error ? e.message : e}. Using lib/booking.ts.`);
    return DEMO;
  }
}
