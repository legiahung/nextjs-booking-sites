"use client";
import { useState, type ReactNode } from "react";
import { money, type Category, type Site, type Treatment } from "@/lib/data";
import Icon from "./Icon";

export default function TreatmentMenu({ intro, treatments, categories, site }: { intro: ReactNode; treatments: Treatment[]; categories: ("All" | Category)[]; site: Site }) {
  const [cat, setCat] = useState<string>("All");
  return (
    <>
      <div className="head">
        {intro}
        <div className="tabs" role="group" aria-label="Lọc liệu trình" id="tabs">
          {categories.filter((c) => (c === "All" ? treatments.length > 1 : treatments.some((t) => t.cat === c))).map((c) => (
            <button key={c} type="button" aria-pressed={c === cat} onClick={() => setCat(c)}>{c === "All" ? "Tất cả" : c}</button>
          ))}
        </div>
      </div>
      {!treatments.length && <p className="muted">Sắp có liệu trình.</p>}
      <ul className="menu" id="menu">
        {treatments.filter((t) => cat === "All" || t.cat === cat).map((t) => (
          <li key={t.id}>
            <h3>{t.name}</h3>
            <span className="p">{money(site, t.price)}</span>
            <p className="d">{t.desc}</p>
            <span className="t"><Icon name="clock" />{t.mins ? `${t.mins} phút · ` : ""}{t.cat}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
