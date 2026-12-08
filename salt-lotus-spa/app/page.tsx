import { BookingProvider, PickLink } from "@/components/BookingContext";
import BookingForm from "@/components/BookingForm";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Sprite from "@/components/Sprite";
import TreatmentMenu from "@/components/TreatmentMenu";
import DataToggle from "@/components/DataToggle";
import { bookingOptions, money } from "@/lib/data";
import { DATASETS, KEYS, type Key } from "@/lib/worst";
import { loadConfig } from "@/lib/sheet";

// the param is read only outside production; production shows the owner's sheet (refreshed each minute) or lib/data.ts
export default async function Page(props: { searchParams: Promise<{ data?: string }> }) {
  const dev = process.env.NODE_ENV !== "production";
  const q = dev ? (await props.searchParams).data : undefined;
  const key: Key = (KEYS as readonly string[]).includes(q ?? "") ? (q as Key) : "demo";
  const cfg = key === "demo" ? await loadConfig() : DATASETS[key];
  const { site, treatments, categories, packages } = cfg;
  const options = bookingOptions(cfg);
  return (
    <BookingProvider initial={options[0] ?? ""} key={key}>
      {dev && <DataToggle active={key} />}
      <Sprite />
      <Header hasPackages={packages.length > 0} />

      <section className="band" id="treatments">
        <div className="wrap">
          <TreatmentMenu treatments={treatments} categories={categories} site={site}
            intro={<div><h2>Treatments</h2><p>Every treatment starts with a foot soak in warm sea salt and a short talk about pressure and focus areas.</p></div>}
          />
        </div>
      </section>

      {packages.length > 0 && (
        <section className="band pk" id="packages">
          <div className="wrap">
            <div className="head"><h2>Half-day packages</h2><p className="muted">Every package ends with tea in the rest garden. The longer two include lunch on the terrace.</p></div>
            <div className="cards">
              {packages.map((p) => (
                <article className="card" key={p.id}>
                  <h3>{p.name}</h3>
                  <div className="price">{money(site, p.price)}</div>
                  <p className="muted">{p.meta}</p>
                  {p.items.length > 0 && <ul>{p.items.map((i) => <li key={i}><Icon name="check" />{i}</li>)}</ul>}
                  <PickLink treatment={p.pick} />
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="band" id="book">
        <div className="wrap book">
          <div>
            <h2>Book a visit</h2>
            <p>Tell us when you would like to come. We confirm by phone within an hour during opening times.</p>
            <p className="muted">Arriving 10 minutes early gives you time for tea and the foot soak. Free cancellation up to 4 hours before.</p>
          </div>
          <BookingForm options={options} />
        </div>
      </section>

      <section className="band pk" id="visit">
        <div className="wrap visit">
          <div><h3><Icon name="map-pin" />Address</h3><p>88 Seaside Road, Nha Trang<br />(sample address)</p></div>
          <div><h3><Icon name="clock" />Opening hours</h3><p>Every day 9:00–21:00<br />Last booking 19:30</p></div>
          <div><h3><Icon name="phone" />Contact</h3><p>Phone 0258 555 0188<br />hello@saltlotus.example</p></div>
        </div>
      </section>

      <footer><span>© 2026 Salt &amp; Lotus Spa (fictional)</span><span>Portfolio concept · design and build by Hung Le</span></footer>
    </BookingProvider>
  );
}
