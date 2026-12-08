import { MENU, MAX_QTY } from "@/lib/menu";

const bad = (error: string) => Response.json({ ok: false, error }, { status: 400 });

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return bad("Invalid JSON.");
  }
  const { items, pickup } = (body ?? {}) as { items?: unknown; pickup?: unknown };

  if (!Array.isArray(items) || items.length === 0 || items.length > MENU.length) return bad("Your order is empty.");
  const seen = new Set<string>();
  const lines: { id: string; name: string; qty: number; cents: number }[] = [];
  for (const it of items) {
    const { id, qty } = (it ?? {}) as { id?: unknown; qty?: unknown };
    const m = MENU.find((x) => x.id === id);
    if (!m || seen.has(m.id)) return bad("Unknown or duplicate menu item.");
    if (typeof qty !== "number" || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY)
      return bad(`Quantity must be a whole number from 1 to ${MAX_QTY}.`);
    seen.add(m.id);
    lines.push({ id: m.id, name: m.name, qty, cents: m.cents });
  }
  const pick = typeof pickup === "string" ? pickup.trim().slice(0, 5) : "";
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(pick)) return bad("Choose a pick-up time.");

  const total = lines.reduce((s, l) => s + l.qty * l.cents, 0); // client total is never read

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return Response.json({ ok: true, demo: true, total });
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ items: lines, total, pickup: pick }),
    });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return Response.json({ ok: false, error: "Could not send the order. Please try again." }, { status: 502 });
  }
  return Response.json({ ok: true, total });
}
