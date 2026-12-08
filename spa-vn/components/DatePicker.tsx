"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Icon from "./Icon";

export const fmtLong = (x: Date) => x.toLocaleDateString("vi-VN", { weekday: "long", day: "numeric", month: "numeric" });
const mon = (x: Date) => `Tháng ${x.getMonth() + 1}, ${x.getFullYear()}`;

export default function DatePicker({ days, pick, onPick }: { days: Date[]; pick: number; onPick: (i: number) => void }) {
  const [month, setMonth] = useState("");
  const [calOpen, setCalOpen] = useState(false);
  const [calM, setCalM] = useState(() => new Date());
  const strip = useRef<HTMLDivElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);
  const calBtn = useRef<HTMLButtonElement>(null);
  const selDay = useRef<HTMLButtonElement>(null);
  const raf = useRef(0);

  useEffect(() => { if (days.length) setMonth(mon(days[pick])); }, [days, pick]);
  useEffect(() => { if (calOpen) selDay.current?.focus(); }, [calOpen]);

  const choose = (i: number, focus?: boolean) => {
    const k = Math.max(0, Math.min(days.length - 1, i));
    onPick(k);
    const b = btns.current[k];
    if (!b) return;
    strip.current?.scrollTo({ left: b.offsetLeft - 8, behavior: "smooth" });
    if (focus) b.focus();
  };
  const closeCal = (focus?: boolean) => { setCalOpen(false); if (focus) calBtn.current?.focus(); };
  const toggleCal = () => {
    if (calOpen) return closeCal();
    if (!days.length) return;
    setCalM(new Date(days[pick].getFullYear(), days[pick].getMonth(), 1));
    setCalOpen(true);
  };

  let calBody: ReactNode = null;
  if (calOpen && days.length) {
    const y = calM.getFullYear(), m = calM.getMonth();
    const lead = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate();
    const now = days[0], last = days[days.length - 1];
    const atStart = y * 12 + m <= now.getFullYear() * 12 + now.getMonth();
    const atEnd = y * 12 + m >= last.getFullYear() * 12 + last.getMonth();
    const nav = (d: number) => setCalM(new Date(y, m + d, 1));
    calBody = (
      <>
        <div className="ch">
          <button type="button" aria-label="Tháng trước" disabled={atStart} onClick={() => nav(-1)}><Icon name="chevron-left" /></button>
          <span>{mon(calM)}</span>
          <button type="button" aria-label="Tháng sau" disabled={atEnd} onClick={() => nav(1)}><Icon name="chevron-right" /></button>
        </div>
        <div className="g">
          {["T2", "T3", "T4", "T5", "T6", "T7", "CN"].map((w) => <span key={w}>{w}</span>)}
          {Array.from({ length: lead }, (_, i) => <i key={"l" + i} />)}
          {Array.from({ length: n }, (_, i) => {
            const x = new Date(y, m, i + 1);
            const k = Math.round((x.getTime() - now.getTime()) / 864e5);
            return (
              <button key={i} type="button" ref={k === pick ? selDay : undefined} aria-pressed={k === pick}
                className={k === 0 ? "today" : undefined} disabled={k < 0 || k >= days.length} aria-label={fmtLong(x)}
                onClick={() => { choose(k); closeCal(true); }}>{i + 1}</button>
            );
          })}
        </div>
        <small>Nhận đặt lịch trước tối đa 4 tháng.</small>
      </>
    );
  }

  const onScroll = () => {
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      if (!strip.current) return;
      const L = strip.current.getBoundingClientRect().left + 8;
      const k = btns.current.findIndex((b) => b && b.getBoundingClientRect().right > L);
      if (k >= 0) setMonth(mon(days[k]));
    });
  };

  return (
    <div className="full dates" role="group" aria-labelledby="dlab">
      <div className="dhead">
        <span className="lab" id="dlab">Ngày</span>
        <span id="month">{month}</span>
        <span className="dnav">
          <button type="button" id="calbtn" ref={calBtn} aria-label="Mở lịch" aria-expanded={calOpen} aria-controls="cal" onClick={toggleCal}><Icon name="calendar" /></button>
          <button type="button" id="prev" aria-label="Ngày trước đó" onClick={() => strip.current?.scrollBy({ left: -216, behavior: "smooth" })}><Icon name="chevron-left" /></button>
          <button type="button" id="next" aria-label="Ngày sau đó" onClick={() => strip.current?.scrollBy({ left: 216, behavior: "smooth" })}><Icon name="chevron-right" /></button>
        </span>
      </div>
      <div className="cal" id="cal" hidden={!calOpen} onKeyDown={(e) => { if (e.key === "Escape") closeCal(true); }}>{calBody}</div>
      <div className="days" id="days" role="radiogroup" aria-label="Chọn ngày" ref={strip} onScroll={onScroll}
        onKeyDown={(e) => {
          const d = ({ ArrowRight: 1, ArrowLeft: -1 } as Record<string, number>)[e.key];
          if (d) { e.preventDefault(); choose(pick + d, true); }
        }}>
        {days.map((x, i) => (
          <button key={i} type="button" role="radio" aria-checked={i === pick} tabIndex={i === pick ? 0 : -1} aria-label={fmtLong(x)}
            ref={(el) => { btns.current[i] = el; }} onClick={() => choose(i)}>
            <small>{i === 0 ? "Hôm nay" : i === 1 ? "Ngày mai" : x.getDay() ? "Thứ " + (x.getDay() + 1) : "CN"}</small>
            <b>{x.getDate()}</b>
            <small>Th{x.getMonth() + 1}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
