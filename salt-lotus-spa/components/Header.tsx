import Icon from "./Icon";

export default function Header({ hasPackages = true }: { hasPackages?: boolean }) {
  return (
    <>
      <div className="demo"><Icon name="info" /> Portfolio demo: Salt &amp; Lotus is a fictional spa. Prices, address and form are samples.</div>
      <nav>
        <a className="logo" href="#top">
          <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><path d="M13 4c3 4 3 10 0 16-3-6-3-12 0-16z" fill="#f19bb0" /><path d="M13 20C9 17 5 14 3 9c5 0 8 4 10 11zM13 20c4-3 8-6 10-11-5 0-8 4-10 11z" fill="#cfe9e2" /></svg>
          Salt &amp; Lotus
        </a>
        <div className="links"><a href="#treatments">Treatments</a>{hasPackages && <a href="#packages">Packages</a>}<a href="#visit">Visit</a></div>
        <a className="btn" href="#book">Book a visit</a>
      </nav>

      <header className="hero" id="top">
        <div className="text">
          <h1>Slow down by the sea</h1>
          <div>
            <p>A small day spa two streets from the beach. Warm-stone massage, sea-salt scrubs and quiet rooms that look out over the bay.</p>
            <div className="cta"><a className="btn" href="#book">Book a visit</a><span><Icon name="clock" /> Open daily 9:00–21:00</span></div>
          </div>
        </div>
        <svg className="scene" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0e4a44" /><stop offset="1" stopColor="#2f7d72" /></linearGradient>
            <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5fa89a" /><stop offset="1" stopColor="#0a3833" /></linearGradient>
            <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#e9f1ee" /><stop offset="1" stopColor="#9fb8b1" /></linearGradient>
          </defs>
          <rect width="1200" height="400" fill="url(#sky)" />
          <circle cx="930" cy="150" r="70" fill="#f19bb0" opacity=".9" />
          <path d="M0 210 Q150 175 300 200 T620 190 T900 205 T1200 185 V400 H0z" fill="#3d8b7e" opacity=".55" />
          <rect y="215" width="1200" height="185" fill="url(#sea)" />
          <g fill="none" stroke="#cfe9e2" strokeWidth="2" opacity=".5">
            <path d="M-40 250 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" />
            <path d="M-40 290 q40 -10 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0" opacity=".6" />
          </g>
          <path d="M0 340 Q300 300 600 330 T1200 320 V400 H0z" fill="#e7dccb" />
          <path d="M0 360 Q300 330 600 352 T1200 345 V400 H0z" fill="#d6c7b0" />
          <g transform="translate(600 0)">
            <ellipse cx="0" cy="352" rx="120" ry="12" fill="#0a3833" opacity=".25" />
            <ellipse cx="0" cy="325" rx="105" ry="30" fill="url(#stone)" />
            <ellipse cx="6" cy="278" rx="80" ry="24" fill="url(#stone)" />
            <ellipse cx="-4" cy="238" rx="58" ry="19" fill="url(#stone)" />
            <ellipse cx="4" cy="206" rx="38" ry="14" fill="url(#stone)" />
            <path d="M4 192c14-18 14-40 0-62-14 22-14 44 0 62z" fill="#f19bb0" />
            <path d="M4 192c-20-6-38-20-46-42 22 2 38 16 46 42zM4 192c20-6 38-20 46-42-22 2-38 16-46 42z" fill="#f7c1cd" />
          </g>
          <g fill="#d6c7b0"><ellipse cx="200" cy="355" rx="44" ry="13" /><ellipse cx="1010" cy="352" rx="60" ry="15" /><ellipse cx="1060" cy="337" rx="30" ry="10" fill="#e9f1ee" /></g>
        </svg>
      </header>
    </>
  );
}
