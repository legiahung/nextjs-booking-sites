import { Sprite, Icon } from "@/components/Sprite";
import { Tooth } from "@/components/Tooth";
import { BookingCard } from "@/components/BookingCard";
import { DevToggle } from "@/components/DevToggle";
import { hoursLines } from "@/lib/booking";
import { DATASETS } from "@/lib/worst";
import { loadConfig } from "@/lib/sheet";

const STEPS = [
  ["Talk", "Ten minutes with the dentist about what bothers you, before anyone picks up a tool."],
  ["Check", "Exam and a digital X-ray if needed. You see the pictures on screen as we look."],
  ["Plan", "A written plan with prices. Take it home and decide in your own time."],
];

export default async function Page({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  // dev only: reading searchParams would make the production page dynamic
  const dev = process.env.NODE_ENV !== "production";
  const key = dev ? (await searchParams).data ?? "demo" : "demo";
  const cfg = (dev && key !== "demo" && DATASETS[key]) || (await loadConfig()), { services, faq } = cfg, [h1, h2] = hoursLines(cfg);
  return (
    <>
      <Sprite />
      <div className="demo"><Icon name="info" /> Portfolio demo: Brightway is a fictional clinic. Prices, hours and booking are samples.</div>
      <nav>
        <a className="logo" href="#top"><svg width="24" height="26" viewBox="0 0 24 26" aria-hidden="true"><path d="M4 3c3-2 5 0 8 0s5-2 8 0c3 3 1 9 0 12-1 4-1 9-3 9s-2-6-5-6-3 6-5 6-2-5-3-9C3 12 1 6 4 3z" fill="#1640c8" /></svg>Brightway Dental</a>
        <div className="links"><a href="#services">Services</a><a href="#first">First visit</a><a href="#faq">Questions</a><a href="#visit">Contact</a></div>
        <a className="btn" href="#book">Book</a>
      </nav>

      <header className="hero band" id="top">
        <div className="wrap">
          <div>
            <h1>Check-ups that don&apos;t make you nervous</h1>
            <p>A family clinic with evening and Saturday hours. Clear prices before we start, and no treatment you didn&apos;t agree to.</p>
            <Tooth />
          </div>
          <BookingCard cfg={cfg} dataKey={dev ? key : undefined} />
        </div>
      </header>

      {services.length > 0 && <section className="band" id="services">
        <div className="wrap">
          <h2>Services and prices</h2>
          <div className="svc" id="svc">
            {services.map((s) => (
              <div key={s.name}><Icon name={s.icon} /><h3>{s.name}</h3><span className="p">{s.price}</span><p>{s.desc}</p></div>
            ))}
          </div>
        </div>
      </section>}

      <section className="band first" id="first">
        <div className="wrap">
          <h2>Your first visit</h2>
          <div className="path">
            {STEPS.map(([t, p], i) => (
              <div key={t}><h3><i>{i + 1}</i>{t}</h3><p>{p}</p></div>
            ))}
          </div>
        </div>
      </section>

      {faq.length > 0 && <section className="band" id="faq">
        <div className="wrap faq">
          <h2>Questions people ask</h2>
          <div>
            {faq.map((f) => (
              <details key={f.q} open={!!f.open}><summary>{f.q}<Icon name="chevron-down" /></summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>}

      <section className="band visit" id="visit">
        <div className="wrap">
          <div><h3><Icon name="map-pin" />Address</h3><p>45 Lake Street, District 3<br />(sample address)</p></div>
          <div><h3><Icon name="clock" />Hours</h3><p>{h1}{h2 && <><br />{h2}</>}</p></div>
          <div><h3><Icon name="phone" />Phone</h3><p>028 555 0123<br />Emergency slots daily</p></div>
        </div>
      </section>

      <footer><span>© 2026 Brightway Dental (fictional)</span><span>Portfolio concept · design and build by Hung Le</span></footer>
      {dev && <DevToggle current={key} />}
    </>
  );
}
