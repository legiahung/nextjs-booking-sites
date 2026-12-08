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
      setMsg("Bạn điền giúp họ tên và số điện thoại nhé.");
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
        setMsg(data.error || "Có lỗi rồi, bạn thử lại giúp nhé.");
        if (data.field === "name" || data.field === "phone") setBad({ [data.field]: true });
      } else if (data.demo) {
        setMsg(`Cảm ơn ${name.trim()}. Nếu là web thật, spa sẽ gọi cho bạn để xác nhận ${treatment} lúc ${time}, ${when}. (Bản mẫu nên chưa gửi gì đi.)`);
      } else {
        setMsg(`Cảm ơn ${name.trim()}. Spa đã nhận yêu cầu ${treatment} lúc ${time}, ${when} và sẽ gọi lại để xác nhận.`);
      }
    } catch {
      setMsg("Không kết nối được, bạn thử lại giúp nhé.");
    } finally {
      setSending(false);
    }
  };

  return (
    <form id="form" noValidate onSubmit={submit}>
      <label>Họ tên<input id="f-name" ref={nameRef} required autoComplete="name" maxLength={100} value={name} style={{ borderColor: bad.name ? red : undefined }} onChange={(e) => setName(e.target.value)} /></label>
      <label>Số điện thoại<input id="f-phone" ref={phoneRef} type="tel" required autoComplete="tel" value={phone} style={{ borderColor: bad.phone ? red : undefined }} onChange={(e) => setPhone(e.target.value)} /></label>
      <label className="full">Liệu trình
        <select id="f-treat" disabled={!options.length} value={treatment} onChange={(e) => setTreatment(e.target.value)}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
      </label>
      <DatePicker days={days} pick={pick} onPick={setPick} />
      <label className="full">Giờ
        <select id="f-time" value={time} onChange={(e) => setTime(e.target.value)}>
          {TIMES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <button className="btn full" type="submit" disabled={sending || !options.length}><Icon name="calendar-check" /> Gửi yêu cầu đặt lịch</button>
      <p className={msg ? "ok show" : "ok"} id="ok" role="status">{msg}</p>
    </form>
  );
}
