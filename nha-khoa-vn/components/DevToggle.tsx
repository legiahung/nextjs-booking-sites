// Dev-only data switch (rendered by app/page.tsx only when NODE_ENV !== "production").
const STATES = ["demo", "worst", "empty", "one", "many"];
export function DevToggle({ current }: { current: string }) {
  return (
    <div style={{ position: "fixed", bottom: 12, left: "50%", transform: "translateX(-50%)", zIndex: 99, display: "flex", gap: 2, padding: 3, borderRadius: 8, background: "#d4d4d8", font: "12px system-ui, sans-serif" }}>
      {STATES.map((s) => (
        <a key={s} href={`?data=${s}`} style={{ padding: "4px 8px", borderRadius: 6, textDecoration: "none", color: "#18181b", background: s === current ? "#fff" : "transparent" }}>{s}</a>
      ))}
    </div>
  );
}
