// Per docenti, coordinatori e dirigenza.
const { C, VERSIONI, RP, DEMO } = require("../comune");
module.exports = { file: "EduWISP-docenti", titolo: "EduWISP per docenti e dirigenza", crea(p) {
  p.copertina("EduWISP per docenti e dirigenza", "Classi, tablet, segnalazioni e SOS\n" + VERSIONI);
  let s = p.pagina("Docente: solo le proprie classi");
  p.web(s, "web-docente", 0.55, 1.5, 5.95, "Le classi dei propri incarichi");
  p.web(s, "web-classe", 6.85, 1.5, 5.95, "App consentite e sblocco per la lezione");
  p.nota(s, "Lo sblocco di un'app vale solo per i tablet di quella classe, per il tempo scelto, e si richiude da solo.", 5.85);
  s = p.pagina("Dirigente: tutto l'istituto");
  p.web(s, "web-preside", 0.55, 1.5, 5.95, "Classi, studenti, dispositivi");
  p.web(s, "web-richieste", 6.85, 1.5, 5.95, "Richieste di app, con pareri delle famiglie");
  s = p.pagina("Nuova interfaccia ad albero");
  p.web(s, "albero-istituto", 0.55, 1.45, 5.95, "Istituto: plessi e classi a sinistra, riepilogo al centro", 800 / 1280);
  p.web(s, "albero-classe", 6.85, 1.45, 5.95, "Classe: studenti, dispositivi e app in schede", 800 / 1280);
  p.nota(s, "Indirizzo /scuola/, accanto al portale classico. Il docente vede solo le sue classi; in basso le ultime attività registrate.", 6.0);
  s = p.pagina("Plessi: planimetrie e SOS");
  p.web(s, "albero-planimetria", 0.55, 1.45, 7.2, "Planimetria del plesso con il nome delle zone", 800 / 1280);
  p.punti(s, [
    "Planimetrie: per ogni plesso le piante, le zone con il loro nome e i beacon",
    "Richieste di app: tutte quelle dell'istituto, le richieste in attesa in cima",
    "SOS: anche quelli archiviati, con esito, chi li ha chiusi e controllo della firma",
    "Aprire l'elenco degli SOS resta registrato",
  ], 8.1, 1.45, 4.7, 4.5);
  s = p.pagina("App Scuola");
  p.fila(s, ["scuola-1", "scuola-2", "scuola-3", "scuola-4", "scuola-5"], RP, 4.4, 1.45, ["Istituto", "Richieste di app", "Coordinamento", "Una richiesta", "Una classe"]);
  s = p.pagina("Segnalazioni ricevute");
  p.punti(s, [
    "Bullismo: referente, coordinatore, dirigente e vicepresidi. Docente scorretto: dirigenza e coordinatore, mai il docente segnalato",
    "La segnalazione può riguardare chi scrive o dei compagni; i genitori sono sempre informati",
    "Stati: ricevuta, presa in carico, chiusa con motivo; note interne visibili solo a chi riceve",
    "Bullismo conservato fino alla fine della quinta superiore dello studente",
    "Nessuna decisione automatica: decidono le persone",
  ], 0.55, 1.5, 12.2, 4.8, 17);
  s = p.pagina("SOS: cosa fa il docente");
  p.schede(s, [
    ["Allarme", C.arancio, "Notifica d'allarme anche ad app chiusa, con la zona dell'edificio e la pianta."],
    ["Sto andando", C.blu, "Chi si muove lo dice: gli altri vedono che qualcuno sta arrivando."],
    ["Archiviazione", C.viola, "Esito (pericolo reale, falso allarme, infondato, errore), perché, e firma con la propria password. Non si cancella."],
  ]);
  s = p.pagina("Ogni azione è firmata");
  p.punti(s, [
    "Il telefono crea una chiave di firma nel suo chip sicuro: non si copia e non esce dal dispositivo",
    "Prendere in carico, note, «sto andando», archiviazioni: ogni azione si conferma con impronta, volto o PIN",
    "Il registro degli accessi è a catena: nessuno può togliere o cambiare una voce senza che si veda",
    "Firma elettronica avanzata, gratuita; i telefoni senza chiave hanno 30 giorni per passare",
  ], 0.55, 1.5, 12.2, 4.8, 18);
  p.chiusura("Prova la demo", DEMO);
} };
