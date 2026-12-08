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
    const miss = [!time && "giờ hẹn", !name.trim() && "họ tên", !phone.trim() && "số điện thoại"].filter(Boolean);
    if (miss.length) return setMsg("Bạn còn thiếu " + miss.join(", ") + ".");
    setSending(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(dataKey ? { "x-data": dataKey } : {}) },
        body: JSON.stringify({ service, date: toISO(x), time, name, phone }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) setMsg(data.error || "Có lỗi rồi, bạn thử lại giúp nhé.");
      else if (data.demo)
        setMsg(`Bản mẫu nên chưa gửi gì đi. Nếu là web thật, phòng khám sẽ ghi lịch ${service} lúc ${time}, ${cfg.weekdaysLong[x.getDay()].toLowerCase()} ${x.getDate()}/${x.getMonth() + 1} và nhắn tin nhắc bạn trước một ngày.`);
      else setMsg(`Cảm ơn ${name.trim()}. Phòng khám đã nhận lịch lúc ${time}, ${cfg.weekdaysLong[x.getDay()].toLowerCase()} ${x.getDate()}/${x.getMonth() + 1} và sẽ nhắn tin xác nhận.`);
    } catch {
      setMsg("Không kết nối được, bạn thử lại giúp nhé.");
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="card" id="book" noValidate onSubmit={submit}>
      <h2>Đặt lịch hẹn</h2>
      <label className="step" htmlFor="svcSel">Bạn cần làm gì?</label>
      <select id="svcSel" value={service} disabled={!options.length} onChange={(e) => setService(e.target.value)}>
        {options.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="step">Chọn ngày</div>
      <div className="chips" id="days">
        {days.map((d, i) => (
          <button type="button" key={i} aria-pressed={i === day} aria-label={`${cfg.weekdaysLong[d.getDay()]} ${d.getDate()}`} onClick={() => { setDay(i); setTime(null); }}>
            {wd[d.getDay()]}<b>{d.getDate()}</b>
          </button>
        ))}
      </div>
      <div className="step">Chọn giờ</div>
      <div className="chips" id="times">
        {slots.map((t) => (
          <button type="button" key={t} aria-pressed={t === time} disabled={taken(t)} onClick={() => setTime(t)}>{t}</button>
        ))}
      </div>
      {full && <p className="full" role="status">{cfg.strings.fullyBooked}</p>}
      <div className="two">
        <label>Họ tên<input id="nm" autoComplete="name" required maxLength={NAME_MAX} value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label>Số điện thoại<input id="ph" type="tel" autoComplete="tel" required maxLength={PHONE_MAX} value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
      </div>
      <button className={blocked ? "btn off" : "btn"} type="submit" disabled={sending || blocked}>
        <Icon name="calendar-check" />
        <span id="cta" style={{ marginLeft: 8 }}>{time ? `Xác nhận · ${wd[x.getDay()]} ${x.getDate()}/${x.getMonth() + 1}, ${time}` : "Xác nhận đặt hẹn"}</span>
      </button>
      <p className="ok" id="ok" role="status">{msg}</p>
    </form>
  );
}
