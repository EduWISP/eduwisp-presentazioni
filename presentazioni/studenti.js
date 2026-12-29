// Per gli studenti: linguaggio semplice.
const { C, RT, DEMO } = require("../comune");
module.exports = { file: "EduWISP-studenti", titolo: "EduWISP per gli studenti", crea(p) {
  p.copertina("Il tuo tablet e le app EduWISP", "Cosa fanno, cosa non fanno e come chiedere aiuto");
  let s = p.pagina("Il tablet della scuola");
  p.punti(s, [
    "È della scuola: le app e le impostazioni le decide la scuola",
    "Se ti serve un'app, la chiedi dall'app Studente: decidono i docenti, sentiti i tuoi genitori",
    "Dentro la scuola il dirigente può vedere dove si trova il tablet; fuori no",
    "La scuola non vede i tuoi messaggi, le foto e i siti che visiti",
    "Il 112 e i numeri di emergenza si chiamano sempre",
  ], 0.55, 1.5, 12.2, 4.8, 20);
  s = p.pagina("Segnalare un problema");
  p.schede(s, [
    ["Per te o per un compagno", C.blu, "Bullismo, cyberbullismo o un docente che si comporta male: puoi segnalarlo anche per chi non ha il coraggio."],
    ["Non è anonima", C.viola, "La ricevono i tuoi genitori, il coordinatore e il dirigente. Prima di inviare l'app te lo ricorda."],
    ["Sii sincero", C.arancio, "Una segnalazione falsa fatta di proposito è una mancanza grave e incide sul voto di comportamento."],
  ], { numeri: false });
  s = p.pagina("SOS: quando sei in pericolo a scuola");
  p.punti(s, [
    "Tieni premuto il tasto SOS per 2 secondi: l'allarme parte con la zona dell'edificio dove ti trovi",
    "Arriva subito a docenti, dirigenza e genitori",
    "Se l'hai premuto per sbaglio hai 10 secondi per annullarlo",
    "Ogni SOS viene archiviato: usalo solo quando serve davvero",
  ], 0.55, 1.5, 12.2, 4.8, 20);
  s = p.pagina("Voglio parlare con qualcuno");
  p.punti(s, [
    "Nell'app trovi i numeri di aiuto: 19696 (Telefono Azzurro) e 114 (Emergenza infanzia)",
    "Da questa voce non parte nessun avviso: né alla scuola né ai genitori",
    "Puoi anche parlarne con un adulto di cui ti fidi",
  ], 0.55, 1.5, 12.2, 4.8, 20);
  s = p.pagina("Sul tuo telefono: l'app del controllo familiare");
  p.fila(s, ["fig-home", "fig-tempo", "fig-notte", "fig-pronto"], RT, 4.6, 1.4, ["Tempo rimasto e regole", "Chiedi più tempo", "Pausa notturna", "Sempre visibile"]);
  p.chiusura("Domande?", "Chiedi a un docente, ai tuoi genitori o leggi l'informativa:\neduwisp.org/docs → Sicurezza e privacy → App Studente");
} };
