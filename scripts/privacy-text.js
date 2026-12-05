// Fails the build if any built page shows something that looks like a phone number or a street address.
import fs from "node:fs";
import path from "node:path";

const root = process.argv[2] ?? "_site";
const patterns = [
  ["phone number", /(?:\+?1[\s.-]?)?\(?\b\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}\b/],
  ["phone number", /\+\d{1,3}[\s.-]?\d{2,4}[\s.-]?\d{3,4}[\s.-]?\d{3,4}/],
  ["street address", /\b\d{1,5}\s+(?:[A-Z][a-z]+\s){1,3}(?:St|Street|Ave|Avenue|Rd|Road|Blvd|Boulevard|Dr|Drive|Lane|Ln|Way|Crescent|Cres|Court|Ct|Place|Pl)\b\.?/],
  ["postal code", /\b[A-Z]\d[A-Z][ -]?\d[A-Z]\d\b/],
  ["zip code with state", /\b[A-Z]{2}\s+\d{5}(?:-\d{4})?\b/],
];
const files = [];
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).forEach((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) walk(p);
  else if (/\.(html|xml)$/.test(e.name)) files.push(p);
});
walk(root);
const found = [];
for (const f of files) {
  const text = fs.readFileSync(f, "utf8").replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ");
  for (const [what, re] of patterns) {
    const m = text.match(re);
    if (m) found.push(`${f}: looks like a ${what}: "${m[0]}"`);
  }
}
console.log(`Searched ${files.length} pages for phone numbers and addresses: ${found.length} found.`);
for (const f of found) console.log(`- ${f}`);
process.exit(found.length ? 1 : 0);
