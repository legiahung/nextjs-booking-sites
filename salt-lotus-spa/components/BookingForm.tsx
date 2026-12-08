"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { TIMES } from "@/lib/data";
import { useBooking } from "./BookingContext";
import DatePicker, { fmtLong } from "./DatePicker";
import Icon from "./Icon";

const p2 = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;
const red = "#c0392b";

export default function BookingForm({ options }: { options: string[] }) {
  const { treatment, setTreatment } = useBooking();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [time, setTime] = useState(TIMES[0]);
  const [days, setDays] = useState<Date[]>([]);
  const [pick, setPick] = useState(1);
  const [bad, setBad] = useState<{ name?: boolean; phone?: boolean }>({});
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);

  // dates are built in the browser so a cached page never shows stale days
  useEffect(() => {
    const n = new Date();
    setDays(Array.from({ length: 120 }, (_, k) => new Date(n.getFullYear(), n.getMonth(), n.getDate() + k)));
  }, []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const b = { name: !name.trim(), phone: !phone.trim() };
    setBad(b);
    if (b.name || b.phone) {
      setMsg("Please fill in your name and phone.");
      (b.name ? nameRef : phoneRef).current?.focus();
      return;
    }
    if (!days.length) return;
    setSending(true);
    setMsg("");
    const when = fmtLong(days[pick]);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), phone: phone.trim(), treatment, date: iso(days[pick]), time }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setMsg(data.error || "Something went wrong. Please try again.");
        if (data.field === "name" || data.field === "phone") setBad({ [data.field]: true });
      } else if (data.demo) {
        setMsg(`Thanks, ${name.trim()}. In a live site we would now call you to confirm ${treatment} on ${when} at ${time}. (Demo: nothing was sent.)`);
      } else {
        setMsg(`Thanks, ${name.trim()}. We have your request for ${treatment} on ${when} at ${time} and will call you to confirm.`);
      }
    } catch {
      setMsg("Could not reach the server. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="form" noValidate onSubmit={submit}>
      <label>Name<input id="f-name" ref={nameRef} required autoComplete="name" maxLength={100} value={name} style={{ borderColor: bad.name ? red : undefined }} onChange={(e) => setName(e.target.value)} /></label>
      <label>Phone<input id="f-phone" ref={phoneRef} type="tel" required autoComplete="tel" value={phone} style={{ borderColor: bad.phone ? red : undefined }} onChange={(e) => setPhone(e.target.value)} /></label>
      <label className="full">Treatment
        <select id="f-treat" disabled={!options.length} value={treatment} onChange={(e) => setTreatment(e.target.value)}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <DatePicker days={days} pick={pick} onPick={setPick} />
      <label className="full">Time
        <select id="f-time" value={time} onChange={(e) => setTime(e.target.value)}>
          {TIMES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <button className="btn full" type="submit" disabled={sending || !options.length}><Icon name="calendar-check" /> Request booking</button>
      <p className={msg ? "ok show" : "ok"} id="ok" role="status">{msg}</p>
    </form>
  );
}
