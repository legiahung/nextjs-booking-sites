import { TIMES, bookingOptions } from "@/lib/data";
import { loadConfig } from "@/lib/sheet";

const fail = (error: string, field: string) => Response.json({ ok: false, error, field }, { status: 400 });

const DAY = 864e5;

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
    if (!b || typeof b !== "object" || Array.isArray(b)) throw 0;
  } catch {
    return fail("Invalid request.", "");
  }
  const s = (k: string) => (typeof b[k] === "string" ? (b[k] as string).trim() : "");
  const name = s("name"), phone = s("phone"), treatment = s("treatment"), date = s("date"), time = s("time");

  if (!name) return fail("Please enter your name.", "name");
  if (name.length > 100) return fail("Name is too long.", "name");
  if (!phone) return fail("Please enter your phone number.", "phone");
  if (phone.length > 30 || !/^[\d\s+().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6)
    return fail("Please enter a valid phone number.", "phone");
  // same source as the page, so a price or service the owner edits is accepted here too
  if (!bookingOptions(await loadConfig()).includes(treatment)) return fail("Please choose a treatment from the list.", "treatment");
  if (!TIMES.includes(time)) return fail("Please choose a time from the list.", "time");

  const t = /^\d{4}-\d{2}-\d{2}$/.test(date) ? Date.parse(date + "T00:00:00Z") : NaN;
  if (isNaN(t) || new Date(t).toISOString().slice(0, 10) !== date) return fail("Please choose a valid date.", "date");
  const n = new Date();
  const today = Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate());
  // one day of slack each way so the visitor's timezone does not matter
  if (t < today - DAY) return fail("That date is in the past.", "date");
  const max = new Date(today);
  max.setUTCMonth(max.getUTCMonth() + 4);
  if (t > max.getTime() + DAY) return fail("Bookings open up to 4 months ahead.", "date");

  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return Response.json({ ok: true, demo: true });
  try {
    const r = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, phone, treatment, date, time, submittedAt: n.toISOString() }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) throw new Error(String(r.status));
    return Response.json({ ok: true });
  } catch {
    return Response.json({ ok: false, error: "We could not send your request. Please try again or call us." }, { status: 502 });
  }
}
