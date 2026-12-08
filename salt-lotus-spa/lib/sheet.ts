// Owner-edited prices: TREATMENTS_SHEET and PACKAGES_SHEET are Google Sheet links ("anyone with the link can view").
// Unset, unreachable or unreadable → the content of lib/data.ts, so the page never breaks.
// shortcut: if Google is down when the page refreshes, it shows the lib/ prices until the next refresh; keep a last-good copy (Vercel KV) if a client ever sees this.
import { DEMO, type Config, type Pkg, type Treatment } from "./data";
import { fetchSheet, parsePrice, pick } from "./csv";

const byName = <T extends { name: string }>(a: (T | null)[]) => {
  const seen = new Set<string>();
  return a.filter((x): x is T => !!x && !seen.has(x.name) && !!seen.add(x.name));
};

function treatment(r: Record<string, string>): Treatment | null {
  const name = pick(r, "name", "tên", "dịch vụ").slice(0, 120), price = parsePrice(pick(r, "price", "giá"));
  if (!name || !(price >= 0)) return null;
  const cat = pick(r, "category", "danh mục", "nhóm").slice(0, 40) || "Other";
  return { id: name, cat, name, desc: pick(r, "description", "mô tả").slice(0, 400), mins: parseInt(pick(r, "minutes", "phút")) || 0, price };
}

function pkg(r: Record<string, string>): Pkg | null {
  const name = pick(r, "name", "tên", "gói").slice(0, 120), price = parsePrice(pick(r, "price", "giá"));
  if (!name || !(price >= 0)) return null;
  const items = pick(r, "includes", "gồm", "bao gồm").split(/[;\n]/).map((s) => s.trim()).filter(Boolean).slice(0, 15);
  return { id: name, name, price, meta: pick(r, "details", "chi tiết").slice(0, 120), items, pick: name };
}

const warn = (what: string) => (e: unknown) => {
  console.warn(`[sheet] ${what}: ${e instanceof Error ? e.message : e}. Using lib/data.ts.`);
  return null;
};

export async function loadConfig(): Promise<Config> {
  const tLink = process.env.TREATMENTS_SHEET, pLink = process.env.PACKAGES_SHEET;
  if (!tLink && !pLink) return DEMO;
  const [t, p] = await Promise.all([
    tLink ? fetchSheet(tLink).then((rows) => byName(rows.map(treatment))).catch(warn("treatments")) : null,
    pLink ? fetchSheet(pLink).then((rows) => byName(rows.map(pkg))).catch(warn("packages")) : null,
  ]);
  // a spa page without treatments is never meant, so an empty tab falls back; no packages is a valid choice
  const treatments = t?.length ? t : DEMO.treatments;
  return {
    site: DEMO.site,
    treatments,
    categories: ["All", ...new Set(treatments.map((x) => x.cat))],
    packages: p ?? DEMO.packages,
  };
}
