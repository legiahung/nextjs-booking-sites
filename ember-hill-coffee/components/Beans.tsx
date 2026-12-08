import { money, type Bean, type Site } from "@/lib/menu";

export default function Beans({ beans: BEANS, site }: { beans: readonly Bean[]; site?: Site }) {
  if (BEANS.length === 0) return null;
  return (
    <section className="band beans" id="beans">
      <div className="wrap">
        <h2>Beans on the shelf</h2>
        <div className="rows">
          {BEANS.map((b) => (
            <div className="bean" key={b.name}>
              <svg viewBox="0 0 72 72" aria-hidden="true">
                <path d="M14 14 L10 66 H62 L58 14z" fill="#c9a27a" />
                <path d="M14 14 l4 -8 h36 l4 8" fill="#8f6a44" />
                <circle cx="36" cy="40" r="14" fill="none" stroke="#d23a2a" strokeWidth="3" />
              </svg>
              <div>
                <h3>{b.name}</h3>
                <p className="notes">{b.origin}</p>
                <p>{b.notes}</p>
                <p><b>{money(b.cents, site)}</b> · 250 g</p>
                <div className="foot">
                  <span className="notes">Roast level, light to dark</span>
                  <div className="meter" role="img" aria-label={`Roast ${b.roast}% toward dark`}>
                    <i style={{ width: `max(${b.roast}%, 6px)` }} />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
