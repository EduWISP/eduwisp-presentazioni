// Per le famiglie.
const { C, VERSIONI, RT, RP, DEMO } = require("../comune");
module.exports = { file: "EduWISP-famiglie", titolo: "EduWISP per le famiglie", crea(p) {
  p.copertina("EduWISP per le famiglie", "Il tablet della scuola e il controllo familiare\n" + VERSIONI);
  let s = p.pagina("Il genitore e la scuola");
  p.web(s, "albero-famiglia-figli", 0.55, 1.5, 6.3, "Portale della scuola · solo i propri figli", 800 / 1280);
  ["gen-s1", "gen-s2", "gen-s4"].forEach((im, i) => p.telefono(s, im, 7.25 + i * 1.9, 1.5, 3.3, RP, ["I miei figli", "Tablet e app", "Parere su una richiesta"][i]));
  p.nota(s, "Il genitore vede il tablet della scuola affidato al figlio e dà il suo parere sulle app che il figlio chiede.", 6.25);
  s = p.pagina("Portale della scuola: richieste e segnalazioni");
  p.web(s, "albero-famiglia-richiesta", 0.55, 1.45, 5.95, "Parere favorevole su un'app chiesta dal figlio", 800 / 1280);
  p.web(s, "albero-famiglia-segnalazioni", 6.85, 1.45, 5.95, "Segnalare alla scuola: bullismo o un docente", 800 / 1280);
  p.nota(s, "La segnalazione non è anonima e arriva alle persone indicate. La famiglia non vede nulla della scuola oltre ai propri figli.", 6.0);
  s = p.pagina("Alla consegna del tablet");
  p.punti(s, [
    "Si firma il modulo di consegna: regole d'uso e informativa (non è un consenso, è una presa visione)",
    "Dentro la scuola il dirigente può vedere dove si trova il tablet; fuori dalla scuola no",
    "Segnalazioni e SOS del figlio arrivano sempre anche ai genitori; per approfondire si va dal dirigente",
    "La scuola non vede messaggi, foto, siti visitati né la posizione fuori dall'istituto",
  ], 0.55, 1.5, 12.2, 4.8, 18);
  p.nota(s, "Modulo scaricabile in ODT, DOCX e PDF: eduwisp.org/docs → Modulistica");
  s = p.pagina("Controllo familiare: a colpo d'occhio");
  p.fila(s, ["gen-figli", "gen-figlio", "gen-pausa"], RT, 4.6, 1.4, ["Tutti i figli", "Richieste, avvisi e posizione attuale", "Pausa immediata e tempo di oggi"]);
  s = p.pagina("Regole, filtro dei siti e famiglia");
  p.fila(s, ["gen-app", "gen-filtro", "gen-regole", "gen-famiglia"], RT, 4.6, 1.4, ["App e chiamate", "Filtro per età e pubblicità", "Regole e dispositivi", "Chi ha visto la posizione"]);
  s = p.pagina("Registrarsi al controllo familiare");
  p.web(s, "fam-registrati", 0.55, 1.45, 6.3, "Pagina Registrati · demo-family.eduwisp.org", 800 / 1280);
  p.punti(s, [
    "Dalla pagina Registrati del server della famiglia, da soli",
    "Nome e cognome, nome utente (va bene anche l'email), data e luogo di nascita",
    "Codice fiscale controllato subito e salvato cifrato; solo maggiorenni",
    "Si conferma l'email, poi un amministratore approva",
    "Lingua a scelta in alto a destra: italiano o inglese",
  ], 7.2, 1.5, 5.6, 4.6, 15);
  p.nota(s, "Il luogo di nascita si confronta con l'elenco dei comuni; i dati anagrafici li vede solo l'amministratore, nella singola richiesta.");
  s = p.pagina("Pannello web del genitore");
  p.web(s, "pan-riepilogo", 0.55, 1.45, 5.95, "Riepilogo, pausa immediata, avvisi", 800 / 1280);
  p.web(s, "pan-richieste", 6.85, 1.45, 5.95, "Richieste di tempo: concedi o rifiuta", 800 / 1280);
  p.nota(s, "Verifica in due passaggi obbligatoria. Dal web si cambiano tutte le regole: tempo, notte, app e siti. Ogni lettura della posizione resta registrata.", 6.0);

  s = p.pagina("Pannello web: app e siti");
  p.web(s, "pan-app", 0.55, 1.45, 5.95, "App: blocco e minuti al giorno, per dispositivo", 800 / 1280);
  p.web(s, "pan-siti", 6.85, 1.45, 5.95, "Siti: categorie per età, siti consentiti e bloccati", 800 / 1280);
  p.nota(s, "Stessi controlli dell'app Genitore. Da maggiorenne il filtro dei siti lo decide il ragazzo.", 6.0);
  s = p.pagina("Quando il figlio chiede aiuto");
  p.schede(s, [
    ["Pericolo", C.arancio, "Chiama il 112 e avvisa i genitori, con la posizione solo se il figlio la sceglie."],
    ["SOS a scuola", C.blu, "La notifica d'allarme arriva subito con la zona dell'edificio, anche ad app chiusa."],
    ["Parlare con qualcuno", C.verde, "Numeri di aiuto (19696, 114) senza avvisare nessuno: chi chiede aiuto non deve avere paura."],
  ]);
  p.chiusura("Prova la demo", DEMO);
} };
