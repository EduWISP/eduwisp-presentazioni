// SPDX-License-Identifier: CC-BY-SA-4.0
// Genera tutte le presentazioni in build/: node crea.js
const fs = require("fs");
const path = require("path");
const { nuova } = require("./comune");

const OUT = path.join(__dirname, "build");
fs.mkdirSync(OUT, { recursive: true });
const elenco = ["progetto", "it", "docenti", "famiglia", "studenti"].map((n) => require("./presentazioni/" + n));
(async () => {
  for (const d of elenco) {
    const p = nuova(d.titolo);
    p.sezione("Introduzione");
    d.crea(p);
    await p.scrivi(path.join(OUT, d.file + ".pptx"));
  }
})();
