// SPDX-License-Identifier: CC-BY-SA-4.0
// Copyright (C) 2026 Michele Salerno e i contributori di EduWISP
// Stile e mattoni comuni a tutte le presentazioni di EduWISP.
const pptxgen = require("pptxgenjs");
const path = require("path");

const IMG = path.join(__dirname, "img");
const W = 13.333;
// Tavolozza: blu EduWISP dominante, verde, arancio e viola come accenti.
const C = {
  testo: "1B2433", blu: "1E3A7B", chiaro: "EEF2F8", bianco: "FFFFFF",
  verde: "1F8A70", arancio: "C2410C", viola: "6B4FA0", grigio: "64748B", oro: "E0A100", bordo: "CBD5E1",
};
const FONT_TITOLI = "Cambria";
const FONT_TESTO = "Calibri";

function nuova(titolo) {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_WIDE";
  pres.theme = { headFontFace: FONT_TITOLI, bodyFontFace: FONT_TESTO };
  pres.title = titolo;
  pres.author = "Michele Salerno";
  pres.company = "EduWISP";

  pres.defineSlideMaster({ title: "COPERTINA", background: { color: C.blu },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.1, w: 11.7, h: 1.6, fontSize: 44, bold: true, color: C.bianco, fontFace: FONT_TITOLI, valign: "bottom", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.85, w: 11.7, h: 1.8, fontSize: 20, color: C.chiaro, valign: "top", align: "left" }, text: "" } },
    ] });
  pres.defineSlideMaster({ title: "SEZIONE", background: { color: C.blu },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.8, y: 2.6, w: 11.7, h: 1.2, fontSize: 40, bold: true, color: C.bianco, fontFace: FONT_TITOLI, valign: "bottom", align: "left" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.8, y: 3.9, w: 11.7, h: 1.6, fontSize: 18, color: C.chiaro, valign: "top", align: "left" }, text: "" } },
    ] });
  pres.defineSlideMaster({ title: "CONTENUTO", background: { color: C.bianco }, margin: [0.5, 0.5, 0.6, 0.5],
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.55, y: 0.3, w: 12.2, h: 0.75, fontSize: 32, bold: true, color: C.blu, fontFace: FONT_TITOLI, valign: "middle", margin: 0, align: "left" }, text: "" } },
      { text: { text: "EduWISP · software libero · demo con soli dati fittizi", options: { x: 0.55, y: 7.0, w: 7, h: 0.3, fontSize: 10, color: C.grigio, margin: 0 } } },
    ],
    slideNumber: { x: 12.3, y: 7.0, w: 0.5, h: 0.3, fontSize: 10, color: C.grigio, align: "right" } });

  let n = 0;
  const id = (s) => s + "-" + (++n);
  let sezioneCorrente = "Introduzione";

  const api = {
    pres, C, W,
    sezione(nome) { sezioneCorrente = nome; pres.addSection({ title: nome }); },
    copertina(titolo, sotto, note) {
      const s = pres.addSlide({ masterName: "COPERTINA", sectionTitle: sezioneCorrente });
      s.addText(titolo, { placeholder: "title" });
      s.addText(sotto, { placeholder: "body" });
      if (note) s.addNotes(note);
      return s;
    },
    divisore(titolo, sotto, sec) {
      api.sezione(sec || titolo);
      const s = pres.addSlide({ masterName: "SEZIONE", sectionTitle: sezioneCorrente });
      s.addText(titolo, { placeholder: "title" });
      s.addText(sotto, { placeholder: "body" });
      return s;
    },
    pagina(titolo, note) {
      const s = pres.addSlide({ masterName: "CONTENUTO", sectionTitle: sezioneCorrente });
      s.addText(titolo, { placeholder: "title" });
      if (note) s.addNotes(note);
      return s;
    },
    punti(s, items, x, y, w, h, size = 16) {
      s.addText(items.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < items.length - 1 } })),
        { x, y, w, h, fontSize: size, color: C.testo, paraSpaceAfter: 10, valign: "top", isTextBox: true, objectName: id("punti") });
    },
    nota(s, testo, y = 6.2, h = 0.6) {
      s.addText(testo, { x: 0.55, y, w: 12.2, h, fontSize: 14, italic: true, color: C.grigio, isTextBox: true, margin: 0, objectName: id("nota") });
    },
    telefono(s, img, x, y, h, ratio, didascalia) {
      const w = h * ratio, b = 0.07;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - b, y: y - b, w: w + 2 * b, h: h + 2 * b, rectRadius: 0.18,
        fill: { color: C.testo }, line: { color: C.testo }, objectName: id("cornice"),
        shadow: { type: "outer", color: C.testo, opacity: 0.25, blur: 8, offset: 3, angle: 90 } });
      s.addImage({ path: path.join(IMG, img + ".jpg"), x, y, w, h, altText: didascalia || img, objectName: id("schermata") });
      if (didascalia) s.addText(didascalia, { x: x - 0.25, y: y + h + 0.15, w: w + 0.5, h: 0.45, fontSize: 12, color: C.testo, align: "center", valign: "top", isTextBox: true, margin: 0, objectName: id("didascalia") });
      return w;
    },
    fila(s, imgs, ratio, h, y, didascalie) {
      const gap = 0.45, w = h * ratio, tot = imgs.length * w + (imgs.length - 1) * gap;
      let x = (W - tot) / 2;
      imgs.forEach((im, i) => { api.telefono(s, im, x, y, h, ratio, didascalie[i]); x += w + gap; });
    },
    web(s, img, x, y, w, didascalia, proporzione = 1007 / 1600) {
      const h = w * proporzione;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.06, y: y - 0.06, w: w + 0.12, h: h + 0.12, rectRadius: 0.08,
        fill: { color: C.chiaro }, line: { color: C.bordo, width: 1 }, objectName: id("cornice-web"),
        shadow: { type: "outer", color: C.testo, opacity: 0.18, blur: 8, offset: 3, angle: 90 } });
      s.addImage({ path: path.join(IMG, img.includes(".") ? img : img + ".jpg"), x, y, w, h, altText: didascalia || img, objectName: id("schermata-web") });
      if (didascalia) s.addText(didascalia, { x, y: y + h + 0.15, w, h: 0.4, fontSize: 12, color: C.testo, align: "center", isTextBox: true, margin: 0, objectName: id("didascalia") });
      return h;
    },
    // Schede con numero o iniziale in un cerchio: [titolo, colore, testo]
    schede(s, voci, { y = 1.45, h = 4.6, colonne = voci.length, numeri = true } = {}) {
      const gap = 0.3, w = (12.2 - gap * (colonne - 1)) / colonne;
      const righe = Math.ceil(voci.length / colonne), hh = righe > 1 ? (h - gap * (righe - 1)) / righe : h;
      voci.forEach(([t, c, d], i) => {
        const x = 0.55 + (i % colonne) * (w + gap), yy = y + Math.floor(i / colonne) * (hh + gap);
        s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y: yy, w, h: hh, rectRadius: 0.15, fill: { color: C.chiaro }, line: { color: C.chiaro }, objectName: id("scheda") });
        s.addShape(pres.shapes.OVAL, { x: x + 0.3, y: yy + 0.3, w: 0.55, h: 0.55, fill: { color: c }, line: { color: c }, objectName: id("cerchio") });
        s.addText(numeri ? String(i + 1) : t[0], { x: x + 0.3, y: yy + 0.3, w: 0.55, h: 0.55, fontSize: 20, bold: true, color: C.bianco, align: "center", valign: "middle", isTextBox: true, margin: 0, objectName: id("numero") });
        // Schede strette: il titolo va sotto il cerchio, su tutta la larghezza.
        const stretta = w < 3.6;
        s.addText(t, stretta
          ? { x: x + 0.3, y: yy + 0.95, w: w - 0.55, h: 0.8, fontSize: 18, bold: true, color: c, fontFace: FONT_TITOLI, valign: "top", isTextBox: true, margin: 0, objectName: id("titolo-scheda") }
          : { x: x + 1.05, y: yy + 0.3, w: w - 1.3, h: 0.55, fontSize: 20, bold: true, color: c, fontFace: FONT_TITOLI, valign: "middle", isTextBox: true, margin: 0, objectName: id("titolo-scheda") });
        const ty = stretta ? 1.8 : 1.05;
        s.addText(d, { x: x + 0.3, y: yy + ty, w: w - 0.55, h: hh - ty - 0.2, fontSize: 15, color: C.testo, valign: "top", isTextBox: true, margin: 0, objectName: id("testo-scheda") });
      });
    },
    planimetria(s, didascalia) {
      const w = 11.4, h = w * 660 / 1640, x = (W - w) / 2, y = 1.45;
      s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: x - 0.08, y: y - 0.08, w: w + 0.16, h: h + 0.16, rectRadius: 0.08,
        fill: { color: C.bianco }, line: { color: C.bordo, width: 1 }, objectName: id("cornice-planimetria") });
      s.addImage({ path: path.join(IMG, "planimetria-esempio.png"), x, y, w, h, altText: "Planimetria di esempio con zone e beacon", objectName: id("planimetria") });
      api.nota(s, didascalia, y + h + 0.3);
    },
    tabella(s, righe, colW, y = 1.45) {
      const H = { bold: true, color: C.bianco, fill: { color: C.blu }, fontSize: 14 };
      const rows = righe.map((r, i) => r.map((c, j) => ({ text: c, options: i === 0 ? { ...H, align: j === r.length - 1 ? "right" : "left" }
        : { fontSize: 14, color: C.testo, bold: j === 0, align: j === r.length - 1 ? "right" : "left", ...(i % 2 === 0 ? { fill: { color: C.chiaro } } : {}) } })));
      s.addTable(rows, { x: 0.55, y, w: 12.2, colW, border: { type: "solid", pt: 0.75, color: C.bordo }, valign: "middle", rowH: 0.6, fontFace: FONT_TESTO, objectName: id("tabella") });
    },
    chiusura(titolo, testo) {
      const s = pres.addSlide({ masterName: "COPERTINA", sectionTitle: sezioneCorrente });
      s.addText(titolo, { placeholder: "title" });
      s.addText(testo, { placeholder: "body" });
    },
    async scrivi(file) { await pres.writeFile({ fileName: file }); console.log("scritto " + file); },
  };
  return api;
}

// Dati che compaiono in più presentazioni: si cambiano qui una volta sola.
const VERSIONI = "Piattaforma 1.0.29 · ISO 1.2.8 · app del figlio 1.3.0 · app Genitore 1.3.0 · 30 dicembre 2026";
const RT = 0.45; // schermate dell'emulatore 1080x2400
const RP = 0.5; // schermate di Google Play 1080x2160
const COSTI = [
  ["Voce", "Cosa", "Costo (IVA incl.)"],
  ["Server Proxmox", "Mini PC o server ricondizionato, 32 GB di RAM, 2 SSD da 1 TB in mirror", "500-900 €"],
  ["Server di backup", "Mini PC o NAS a 2 dischi, 2 × 4 TB", "300-500 €"],
  ["Beacon Bluetooth", "20-40 per plesso, 6-13 € l'uno; pile ogni 2-3 anni", "150-500 €"],
  ["Base EduWISP", "Software libero: nessuna licenza", "950-1.900 €"],
  ["Rete con OpenWISP (facoltativa)", "Router OpenWrt 100-250 €, 10-20 AP Wi-Fi 6 Zyxel NWA50AX (circa 80-90 €), switch PoE 250-400 €", "1.150-2.450 €"],
  ["Progetto completo", "Base + rete gestita", "2.100-4.350 €"],
];
const DEMO = "Scuola: demo-school.eduwisp.org · Famiglia: demo-family.eduwisp.org\nUtente demo, password demo, in sola lettura · Codice e documentazione: github.com/EduWISP · eduwisp.org";

module.exports = { nuova, C, VERSIONI, RT, RP, COSTI, DEMO };
