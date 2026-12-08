"use client";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import { MAX_QTY, money, type Site, type MenuItem } from "@/lib/menu";

const pad = (n: number) => String(n).padStart(2, "0");

type Props = { menu: readonly MenuItem[]; categories: readonly string[]; site?: Site; initialBag?: Record<string, number> };

export default function OrderAhead({ menu: MENU, categories: ALL_CATEGORIES, site, initialBag = {} }: Props) {
  const CATEGORIES = ALL_CATEGORIES.filter((c) => MENU.some((m) => m.category === c)); // hide empty tabs
  const [cat, setCat] = useState(CATEGORIES[0]);
  const [bag, setBag] = useState<Record<string, number>>(initialBag);
  const [times, setTimes] = useState<string[]>([]);
  const [pick, setPick] = useState("");
  const [msg, setMsg] = useState("");
  const [sending, setSending] = useState(false);

  // Times depend on the visitor's clock, so they are built after mount (avoids a hydration mismatch).
  useEffect(() => {
    const now = Date.now();
    const t = Array.from({ length: 8 }, (_, i) => {
      const d = new Date(now + (10 + (i + 1) * 5) * 60000);
      return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
    });
    setTimes(t);
    setPick(t[0]);
  }, []);

  const lines = MENU.filter((m) => (bag[m.id] ?? 0) > 0).map((m) => ({ ...m, qty: bag[m.id] }));
  const total = lines.reduce((s, l) => s + l.qty * l.cents, 0);
  const empty = lines.length === 0;

  const change = (id: string, d: number) =>
    setBag((b) => ({ ...b, [id]: Math.min(MAX_QTY, Math.max(0, (b[id] ?? 0) + d)) }));

  async function send() {
    if (empty || sending) return;
    if (!pick) return setMsg("Choose a pick-up time.");
    setSending(true);
    setMsg("");
    try {
      const res = await fetch("/api/order", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ items: lines.map((l) => ({ id: l.id, qty: l.qty })), pickup: pick }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) setMsg(data.error ?? "Something went wrong. Please try again.");
      else if (data.demo)
        setMsg(`Demo only, nothing was sent. On a live site your order would be ready at the counter at ${pick}.`);
      else setMsg(`Thanks! Your order (${money(data.total)}) will be ready at the counter at ${pick}.`);
    } catch {
      setMsg("Could not reach the server. Please try again.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section className="band" id="menu">
      <div className="wrap order">
        <div>
          <h2>Order ahead, skip the queue</h2>
          <p>Order now and it&apos;s ready at the counter in about 10 minutes.</p>
          {CATEGORIES.length === 0 && <p>Menu coming soon.</p>}
          <div className="tabs" role="group" aria-label="Menu section">
            {CATEGORIES.map((c) => (
              <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c}</button>
            ))}
          </div>
          <ul className="menu">
            {MENU.filter((m) => m.category === cat).map((m) => (
              <li key={m.id}>
                <div><h3>{m.name}</h3><p>{m.desc}</p></div>
                <span className="p">{money(m.cents, site)}</span>
                <button className="add" type="button" aria-label={`Add ${m.name}`} onClick={() => { change(m.id, 1); setMsg(""); }}>
                  <Icon id="plus" />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <aside className="bag" aria-live="polite">
          <h3>Your order</h3>
          <div>
            {empty ? (
              <p className="empty"><Icon id="shopping-bag" /><span>{CATEGORIES.length ? "Nothing yet. Tap + on anything in the menu." : "Ordering opens when the menu is ready."}</span></p>
            ) : (
              <>
                <ul>
                  {lines.map((l) => (
                    <li key={l.id}>
                      <button type="button" aria-label={`Remove one ${l.name}`} onClick={() => change(l.id, -1)}><Icon id="minus" /></button>
                      <span>{l.qty} × {l.name}</span>
                      <b>{money(l.qty * l.cents, site)}</b>
                    </li>
                  ))}
                </ul>
                <div className="tot"><span>Total</span><span>{money(total, site)}</span></div>
              </>
            )}
          </div>
          <label>
            <span><Icon id="clock" /> Pick-up time</span>
            <select value={pick} onChange={(e) => setPick(e.target.value)}>
              {times.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <button className="btn" type="button" disabled={empty || sending} style={{ opacity: empty ? 0.5 : 1 }} onClick={send}>
            {empty ? "Place order" : <span>Place order · <span className="nw">{money(total, site)}</span></span>}
          </button>
          <p className="msg" role="status">{msg}</p>
        </aside>
      </div>
    </section>
  );
}
