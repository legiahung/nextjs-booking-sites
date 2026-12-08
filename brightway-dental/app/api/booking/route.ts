import { NextResponse } from "next/server";
import { NAME_MAX, PHONE_MAX, isTaken, optionsOf, slotsFor, type Booking } from "@/lib/booking";
import { DATASETS } from "@/lib/worst";
import { loadConfig } from "@/lib/sheet";

const fail = (field: string, error: string) => NextResponse.json({ ok: false, field, error }, { status: 400 });
const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(req: Request) {
  let b: Record<string, unknown>;
  try {
    b = await req.json();
    if (!b || typeof b !== "object") throw new Error("not an object");
  } catch {
    return fail("body", "Invalid request.");
  }

  // dev only: the card sends x-data so the fixtures can be booked against their own config
  const cfg = (process.env.NODE_ENV !== "production" && DATASETS[req.headers.get("x-data") ?? ""]) || (await loadConfig()); // same source as the page

  const service = str(b.service);
  if (!optionsOf(cfg).includes(service)) return fail("service", "Please choose a service from the list.");

  const date = str(b.date);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const ms = m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) : NaN;
  const dt = new Date(ms);
  if (!m || dt.getUTCFullYear() !== +m[1] || dt.getUTCMonth() !== +m[2] - 1 || dt.getUTCDate() !== +m[3])
    return fail("date", "Please choose a valid day.");
  // one day of slack so a visitor west of the server's timezone is not rejected
  const n = new Date();
  if (ms < Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate()) - 86400000)
    return fail("date", "That day is in the past.");

  if (!cfg.hours[dt.getUTCDay()]) return fail("date", "We are closed that day.");
  const time = str(b.time);
  if (!slotsFor(cfg, dt.getUTCDay()).includes(time)) return fail("time", "Please choose a time from the list.");
  if (isTaken(cfg, dt.getUTCDate(), dt.getUTCDay(), time)) return fail("time", "That time is already taken.");

  const name = str(b.name).slice(0, NAME_MAX);
  if (!name) return fail("name", "Please enter your name.");
  const phone = str(b.phone).slice(0, PHONE_MAX);
  if (!phone) return fail("phone", "Please enter your phone.");
  if (!/\d/.test(phone)) return fail("phone", "Phone needs some digits.");

  const booking: Booking = { service, date, time, name, phone };
  const url = process.env.FORM_WEBHOOK_URL;
  if (!url) return NextResponse.json({ ok: true, demo: true });
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(booking) });
    if (!r.ok) throw new Error(String(r.status));
  } catch {
    return NextResponse.json({ ok: false, error: "Could not send your booking. Please call us instead." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
