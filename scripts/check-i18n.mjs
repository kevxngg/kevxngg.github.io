// Comprueba que todos los idiomas tienen la misma estructura que el inglés.
import { LANGS } from "./build.mjs";
const shape = (v) => Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, shape(v[k])])) : typeof v;
const en = JSON.stringify(shape((await import("./i18n/en.mjs")).default));
let bad = 0;
for (const l of LANGS) {
  const s = JSON.stringify(shape((await import(`./i18n/${l}.mjs`)).default));
  if (s !== en) { console.error(`${l}: estructura distinta del inglés`); bad++; }
}
if (bad) process.exit(1); else console.log("i18n OK");
