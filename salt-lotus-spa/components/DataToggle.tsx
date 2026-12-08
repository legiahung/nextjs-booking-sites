// Dev-only: app/page.tsx renders this only when NODE_ENV !== "production". Plain links so the choice lives in the URL.
import { KEYS, type Key } from "@/lib/worst";

export default function DataToggle({ active }: { active: Key }) {
  return (
    <div role="group" aria-label="Test data" style={{ position: "fixed", bottom: 12, left: "50%", transform: "translateX(-50%)", zIndex: 99, display: "flex", gap: 2, padding: 3, background: "#d4d4d8", borderRadius: 999, font: "12px system-ui, sans-serif", boxShadow: "0 1px 4px rgb(0 0 0/.2)" }}>
      {KEYS.map((k) => (
        <a key={k} href={`/?data=${k}`} aria-current={k === active} style={{ padding: "5px 10px", borderRadius: 999, textDecoration: "none", color: "#18181b", background: k === active ? "#fff" : "transparent", fontWeight: k === active ? 600 : 400 }}>{k}</a>
      ))}
    </div>
  );
}
