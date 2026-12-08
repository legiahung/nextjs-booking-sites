// Self-test for lib/csv.ts (identical in every site): node csv.test.ts
import assert from "node:assert/strict";
import { parseCSV, records, csvUrl, parsePrice, pick } from "./salt-lotus-spa/lib/csv.ts";
assert.deepEqual(parseCSV('a,b\r\n"x, y","say ""hi""\nline2"\r\n'), [["a","b"],["x, y",'say "hi"\nline2']]);
assert.deepEqual(parseCSV("a,b\nc,"), [["a","b"],["c",""]]);
const r = records("\uFEFFName ,Giá\r\nMassage đá nóng,1.250.000 ₫\r\n,\r\nOnly name\r\n");
assert.deepEqual(r, [{ name: "Massage đá nóng", "giá": "1.250.000 ₫" }, { name: "Only name", "giá": "" }]);
assert.equal(pick(r[0], "price", "giá"), "1.250.000 ₫");
assert.equal(csvUrl("https://docs.google.com/spreadsheets/d/AbC-1_x/edit#gid=123"), "https://docs.google.com/spreadsheets/d/AbC-1_x/export?format=csv&gid=123");
assert.equal(csvUrl("https://docs.google.com/spreadsheets/d/AbC/edit?usp=sharing"), "https://docs.google.com/spreadsheets/d/AbC/export?format=csv&gid=0");
const pub = "https://docs.google.com/spreadsheets/d/e/2PACX-1v/pub?gid=0&single=true&output=csv";
assert.equal(csvUrl(pub), pub);
for (const [s, n] of [["$28", 28], ["1.250.000 ₫", 1250000], ["1,490,000", 1490000], ["28.5", 28.5], ["28,5", 28.5], ["0", 0]] as const) assert.equal(parsePrice(s), n, s);
for (const s of ["", "free", "1.2.3"]) assert.ok(Number.isNaN(parsePrice(s)), s);
console.log("csv self-test OK");
