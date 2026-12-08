// Reads a Google Sheet tab the owner edits. Same file in every site; no imports so it can be tested with plain node.

/** RFC 4180: quoted cells, "" escapes, commas and line breaks inside quotes, CRLF rows. */
export function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cell = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) {
      if (c !== '"') cell += c;
      else if (text[i + 1] === '"') { cell += '"'; i++; }
      else q = false;
    } else if (c === '"') q = true;
    else if (c === ",") { row.push(cell); cell = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(cell); rows.push(row); row = []; cell = "";
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

/** Rows keyed by the header row (trimmed, lowercased). Blank rows dropped, at most 200 rows. */
export function records(text: string): Record<string, string>[] {
  const [head = [], ...rows] = parseCSV(text.replace(/^﻿/, "").normalize("NFC")); // some Vietnamese keyboards type decomposed accents
  const keys = head.map((h) => h.trim().toLowerCase());
  return rows
    .filter((r) => r.some((c) => c.trim()))
    .slice(0, 200)
    .map((r) => Object.fromEntries(keys.map((k, i) => [k, (r[i] ?? "").trim()])));
}

/** First non-empty value among header names, so a sheet can use English or Vietnamese headers. */
export const pick = (r: Record<string, string>, ...names: string[]) => names.map((n) => r[n]).find(Boolean) ?? "";

/** The link the owner copies from the browser (…/edit#gid=123) becomes its CSV export. Published …/d/e/… links pass through. */
export function csvUrl(link: string) {
  const id = /\/spreadsheets\/d\/([\w-]+)/.exec(link)?.[1];
  if (!id || id === "e") return link;
  const gid = /[#&?]gid=(\d+)/.exec(link)?.[1] ?? "0";
  return `https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`;
}

/** Fetches a tab, refreshed at most once a minute. A sheet that is not shared answers with a sign-in page, so anything but CSV throws. */
export async function fetchSheet(link: string) {
  const r = await fetch(csvUrl(link), { next: { revalidate: 60 }, signal: AbortSignal.timeout(5000) });
  if (!r.ok || !(r.headers.get("content-type") ?? "").includes("text/csv")) throw new Error(`sheet answered ${r.status} ${r.headers.get("content-type")}`);
  return records(await r.text());
}

/** "$28", "1.250.000 ₫", "1,490,000", "28.5" → number; anything else NaN. */
export function parsePrice(s: string) {
  const v = s.replace(/[^\d.,]/g, "");
  if (/^\d{1,3}([.,]\d{3})+$/.test(v)) return Number(v.replace(/[.,]/g, ""));
  if (/^\d+([.,]\d{1,2})?$/.test(v)) return Number(v.replace(",", "."));
  return NaN;
}
