import IconSprite from "@/components/IconSprite";
import Icon from "@/components/Icon";
import Hero from "@/components/Hero";
import OrderAhead from "@/components/OrderAhead";
import Beans from "@/components/Beans";
import { MENU, CATEGORIES, BEANS } from "@/lib/menu";
import { DATASETS, DataToggle } from "@/lib/worst";

export default async function Page({ searchParams }: { searchParams: Promise<{ data?: string }> }) {
  // Dev only: ?data= picks a fixture. In production searchParams is never read, so the page stays static demo.
  const dev = process.env.NODE_ENV !== "production";
  const key = dev ? (await searchParams).data ?? "demo" : "demo";
  const d = (dev && DATASETS[key]) || { menu: MENU, categories: CATEGORIES, beans: BEANS, site: undefined, initialBag: undefined };
  return (
    <>
      <IconSprite />
      <div className="demo">
        <Icon id="info" /> Portfolio demo: Ember Hill is a fictional roastery. Menu, prices and address are samples.
      </div>
      <nav>
        <a className="logo" href="#top">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
            <ellipse cx="12" cy="12" rx="8" ry="11" fill="#d23a2a" transform="rotate(30 12 12)" />
            <path d="M7 19c4-4 6-10 10-14" stroke="#2a1710" strokeWidth="2" fill="none" />
          </svg>
          Ember Hill
        </a>
        <div className="links">
          <a href="#menu">Menu</a>
          {d.beans.length > 0 && <a href="#beans">Beans</a>}
          <a href="#visit">Visit</a>
        </div>
        <a className="btn" href="#menu">Order ahead</a>
      </nav>
      <Hero />
      <OrderAhead key={key} menu={d.menu} categories={d.categories} site={d.site} initialBag={d.initialBag} />
      <Beans beans={d.beans} site={d.site} />
      <section className="band" id="visit">
        <div className="wrap visit">
          <div><h3><Icon id="map-pin" />Find us</h3><p>21 Hillside Lane, Da Lat<br />(sample address)</p></div>
          <div><h3><Icon id="clock" />Hours</h3><p>Mon–Fri 7:00–18:00<br />Sat–Sun 7:30–20:00</p></div>
          <div><h3><Icon id="phone" />Wholesale</h3><p>Beans for cafés and offices<br />Phone 0263 555 0142</p></div>
        </div>
      </section>
      <footer><span>© 2026 Ember Hill Coffee (fictional)</span><span>Portfolio concept · design and build by Hung Le</span></footer>
      {dev && <DataToggle active={key} />}
    </>
  );
}
