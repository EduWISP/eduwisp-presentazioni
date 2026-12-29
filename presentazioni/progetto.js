// Presentazione del progetto: per dirigenti, enti, chi decide se adottarlo.
const { C, VERSIONI, COSTI, DEMO } = require("../comune");
module.exports = { file: "EduWISP-progetto", titolo: "EduWISP: il progetto", crea(p) {
  p.copertina("EduWISP", "Tablet della scuola, controllo familiare e sicurezza a scuola, con software libero\n" + VERSIONI,
    "Presentazione generale. Tutte le schermate vengono dalla demo pubblica con soli dati fittizi.");
  let s = p.pagina("Il problema");
  p.schede(s, [
    ["Tablet a scuola", C.blu, "Le scuole danno tablet agli studenti ma hanno pochi strumenti per gestirli insieme alle famiglie, nel rispetto delle leggi su privacy e minori."],
    ["Famiglie sole", C.viola, "I genitori usano app commerciali per il controllo familiare, che spesso raccolgono più dati di quelli che servono."],
    ["Sicurezza", C.arancio, "Bullismo e situazioni di pericolo avvengono dove non ci sono adulti: un bagno, un corridoio, un atrio."],
  ], { numeri: false });
  s = p.pagina("La risposta: una piattaforma, tre punti di vista");
  p.schede(s, [
    ["Scuola", C.blu, "Portale web e app Scuola: dirigente e docenti gestiscono classi, tablet e app consentite. Il tablet dello studente è gestito dalla scuola."],
    ["Famiglia", C.viola, "App Genitore e pannello web: richieste di app dalla scuola e controllo familiare sui dispositivi personali, con regole chiare."],
    ["Studente", C.verde, "App Studente sul tablet e app del figlio su telefono e computer: vede le stesse regole dei genitori, chiede aiuto quando serve."],
  ], { numeri: false });
  p.nota(s, "Regola di fondo: la scuola non vede mai posizione, mappe e dati del controllo familiare.");
  s = p.pagina("Sicurezza a scuola");
  p.schede(s, [
    ["Segnalazioni", C.blu, "Bullismo, cyberbullismo o docente scorretto, anche per un compagno. Non anonime, a genitori, coordinatore e dirigenza."],
    ["SOS", C.arancio, "Tasto sul tablet: allarme con la zona dell'edificio a docenti, dirigenza e genitori, anche ad app chiusa."],
    ["Archivio firmato", C.viola, "Gli SOS non si cancellano: si archiviano con esito, motivazione e firma di chi archivia."],
    ["Autorità", C.verde, "Su richiesta scritta l'amministratore IT estrae i dati; il dirigente è sempre avvisato."],
  ], { colonne: 4 });
  s = p.pagina("Fiducia e regole");
  p.punti(s, [
    "Conforme a GDPR e leggi italiane su privacy e minori: valutazioni d'impatto (DPIA) pubblicate",
    "Ogni azione del personale è firmata con una chiave nel telefono; il registro degli accessi è a catena",
    "I numeri di emergenza si possono chiamare sempre, su ogni dispositivo",
    "Tutto software libero (AGPL), documentazione e decisioni pubbliche in italiano e inglese",
    "Nessun servizio a pagamento obbligatorio: i dati restano sui server della scuola",
  ], 0.55, 1.5, 12.2, 4.8, 18);
  s = p.pagina("Quanto costa: stima indicativa per un plesso");
  p.tabella(s, COSTI, [3.2, 6.8, 2.2]);
  p.nota(s, "Prezzi indicativi di dicembre 2026, da verificare con i fornitori. Esclusi installazione, cablaggio ed elettricità.", 6.05);
  s = p.pagina("A che punto siamo");
  p.schede(s, [
    ["Fatto", C.verde, "Piattaforma, ISO di installazione, app Android, controllo familiare, segnalazioni, SOS, notifiche immediate, estrazione per le autorità, firma di ogni azione."],
    ["In corso", C.oro, "Mappa dei dispositivi della scuola, interfaccia ad albero (famiglia e scuola fatte), dashboard dei server (sola lettura fatta, azioni da fare)."],
    ["In attesa", C.grigio, "Revisione di Google Play, parere del DPO sulle DPIA, revisione esterna della cifratura, prove con scuole reali."],
  ], { numeri: false });
  p.chiusura("Prova la demo", DEMO);
} };
