// Seeded LCG, same sequence as the original page.
function beanField() {
  let s = 7;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 22 }, () => {
    const x = (rnd() * 1200).toFixed(0);
    const y = (350 + rnd() * 60).toFixed(0);
    const r = (rnd() * 360).toFixed(0);
    const k = (0.7 + rnd() * 0.5).toFixed(2);
    return `translate(${x} ${y}) rotate(${r}) scale(${k})`;
  });
}

const FONT = { fontFamily: "var(--font-archivo)" };

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="top">
        <h1>Roasted on Tuesday, in your cup by Friday</h1>
        <div>
          <p>A small roastery and coffee bar. We roast single-origin beans in 5 kg batches and brew them every way you like.</p>
          <div className="cta"><a className="btn" href="#menu">Order ahead</a><a className="btn ghost" href="#beans">Buy beans</a></div>
        </div>
      </div>
      <svg className="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <defs>
          <linearGradient id="cup" x1="0" x2="1"><stop offset="0" stopColor="#fffaf2" /><stop offset="1" stopColor="#e3d2bb" /></linearGradient>
          <linearGradient id="kraft" x1="0" x2="1"><stop offset="0" stopColor="#c9a27a" /><stop offset="1" stopColor="#a77d55" /></linearGradient>
          <g id="bean"><ellipse rx="13" ry="18" fill="#5a3324" /><path d="M-2 -16 C6 -6 -6 6 2 16" stroke="#2a1710" strokeWidth="2.5" fill="none" /></g>
        </defs>
        <rect width="1200" height="420" fill="#2a1710" />
        <rect y="330" width="1200" height="90" fill="#4a2a1c" />
        <rect y="330" width="1200" height="6" fill="#5e3826" />
        <g id="beanfield">
          {beanField().map((t, i) => <use key={i} href="#bean" transform={t} />)}
        </g>
        <g transform="translate(330 0)">
          <ellipse cx="0" cy="334" rx="190" ry="20" fill="#1a0d08" opacity=".5" />
          <ellipse cx="0" cy="322" rx="170" ry="22" fill="#e3d2bb" />
          <path d="M-130 170 H130 L112 300 Q105 330 70 330 H-70 Q-105 330 -112 300z" fill="url(#cup)" />
          <path d="M128 190 q70 0 66 50 q-4 46 -80 50" stroke="#e3d2bb" strokeWidth="20" fill="none" />
          <ellipse cx="0" cy="170" rx="130" ry="24" fill="#fffaf2" />
          <ellipse cx="0" cy="172" rx="116" ry="18" fill="#6b3a22" />
          <path d="M-20 172 q20 -12 40 0 q-20 10 -40 0z" fill="#d9a77c" />
          <g fill="none" stroke="#f6ead9" strokeWidth="7" strokeLinecap="round" opacity=".8">
            <path className="steam" d="M-40 140 q-18 -24 0 -48 q18 -24 0 -48" />
            <path className="steam" style={{ animationDelay: "1.3s" }} d="M10 140 q-18 -24 0 -48 q18 -24 0 -48" />
            <path className="steam" style={{ animationDelay: "2.6s" }} d="M60 140 q-18 -24 0 -48 q18 -24 0 -48" />
          </g>
        </g>
        <g transform="translate(820 0)">
          <ellipse cx="0" cy="336" rx="140" ry="14" fill="#1a0d08" opacity=".5" />
          <path d="M-110 110 L-120 330 H120 L110 110z" fill="url(#kraft)" />
          <path d="M-110 110 L-96 80 H96 L110 110z" fill="#b48a60" />
          <path d="M-96 80 l8 -12 h176 l8 12" fill="#8f6a44" />
          <circle cx="0" cy="215" r="64" fill="none" stroke="#d23a2a" strokeWidth="5" />
          <circle cx="0" cy="215" r="52" fill="none" stroke="#d23a2a" strokeWidth="2" />
          <text x="0" y="207" textAnchor="middle" style={FONT} fontWeight="900" fontSize="18" fill="#d23a2a">EMBER</text>
          <text x="0" y="230" textAnchor="middle" style={FONT} fontWeight="900" fontSize="18" fill="#d23a2a">HILL</text>
          <text x="0" y="300" textAnchor="middle" style={FONT} fontWeight="700" fontSize="15" fill="#2a1710">Da Lat · Arabica · 250 g</text>
        </g>
      </svg>
    </header>
  );
}
