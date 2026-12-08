"use client";
import { useEffect, useState, type FormEvent } from "react";
import { Icon } from "./Sprite";
import { NAME_MAX, PHONE_MAX, isTaken, nextDays, optionsOf, slotsFor, toISO, type Config } from "@/lib/booking";

export function BookingCard({ cfg, dataKey }: { cfg: Config; dataKey?: string }) {
  const options = optionsOf(cfg), wd = cfg.weekdays;
  // dates depend on the visitor's clock, so they are filled in after mount
  const [days, setDays] = useState<Date[]>([]);
  const [day, setDay] = useState(0);
  const [time, setTime] = useState<string | null>(null);
  const [service, setService] = useState(options[0] ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => setDays(nextDays(cfg)), [cfg]);

  const x = days[day];
  const slots = x ? slotsFor(cfg, x.getDay()) : [];
  const taken = (t: string) => isTaken(cfg, x.getDate(), x.getDay(), t);
  const full = !!x && slots.length > 0 && slots.every(taken);
  const noDays = !cfg.dayCount || cfg.hours.every((h) => !h);
  const blocked = !options.length || noDays || (!!x && (!slots.length || full));

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (blocked || !x) return;
    const miss = [!time && "a time", !name.trim() && "your name", !phone.trim() && "your phone"].filter(Boolean);
    if (miss.length) return setMsg("Please choose " + miss.join(", ") + ".");
    setSending(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(dataKey ? { "x-data": dataKey } : {}) },
        body: JSON.stringify({ service, date: toISO(x), time, name, phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) setMsg(data.error || "Something went wrong. Please try again.");
      else if (data.demo)
        setMsg(`Demo only, nothing was sent. A live site would book ${service} on ${wd[x.getDay()]} ${x.getDate()}/${x.getMonth() + 1} at ${time} and text a reminder the day before.`);
      else setMsg(`Thanks, ${name.trim()}. We got your request for ${wd[x.getDay()]} ${x.getDate()}/${x.getMonth() + 1} at ${time} and will text you to confirm.`);
    } catch {
      setMsg("Could not reach the server. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card" id="book" noValidate onSubmit={submit}>
      <h2>Book an appointment</h2>
      <label className="step" htmlFor="svcSel">What do you need?</label>
      <select id="svcSel" value={service} disabled={!options.length} onChange={(e) => setService(e.target.value)}>
        {options.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="step">Pick a day</div>
      <div className="chips" id="days">
        {days.map((d, i) => (
          <button type="button" key={i} aria-pressed={i === day} aria-label={`${cfg.weekdaysLong[d.getDay()]} ${d.getDate()}`} onClick={() => { setDay(i); setTime(null); }}>
            {wd[d.getDay()]}<b>{d.getDate()}</b>
          </button>
        ))}
      </div>
      <div className="step">Pick a time</div>
      <div className="chips" id="times">
        {slots.map((t) => (
          <button type="button" key={t} aria-pressed={t === time} disabled={taken(t)} onClick={() => setTime(t)}>{t}</button>
        ))}
      </div>
      {full && <p className="full" role="status">{cfg.strings.fullyBooked}</p>}
      <div className="two">
        <label>Name<input id="nm" autoComplete="name" required maxLength={NAME_MAX} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Phone<input id="ph" type="tel" autoComplete="tel" required maxLength={PHONE_MAX} value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
      </div>
      <button className={blocked ? "btn off" : "btn"} type="submit" disabled={sending || blocked}>
        <Icon name="calendar-check" />
        <span id="cta" style={{ marginLeft: 8 }}>{time ? `Confirm · ${wd[x.getDay()]} ${x.getDate()}, ${time}` : "Confirm booking"}</span>
      </button>
      <p className="ok" id="ok" role="status">{msg}</p>
    </form>
  );
}
