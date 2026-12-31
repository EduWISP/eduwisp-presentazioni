// Per il reparto IT: installazione, server, sicurezza, manutenzione.
const { C, VERSIONI, COSTI, DEMO } = require("../comune");
module.exports = { file: "EduWISP-reparto-IT", titolo: "EduWISP per il reparto IT", crea(p) {
  p.copertina("EduWISP per il reparto IT", "Installare, collegare e mantenere i server\n" + VERSIONI);
  let s = p.pagina("I server");
  p.schede(s, [
    ["Scuola", C.blu, "Django, PostgreSQL, Redis, Celery e nginx. Portale, API delle app, DPC dei tablet, notifiche ntfy."],
    ["Famiglia", C.viola, "Istanza separata per il controllo familiare: la scuola non ne vede i dati."],
    ["Proxy", C.verde, "Unico indirizzo pubblico, TLS verificato verso ogni server, CrowdSec contro gli attacchi."],
    ["Backup", C.grigio, "Borg cifrato, mai esposto su Internet; riceve anche i log remoti cifrati."],
  ], { colonne: 4 });
  p.nota(s, "Su un solo Proxmox possono stare scuola, famiglia e proxy; il backup va su una macchina separata.");
  s = p.pagina("Installazione dalla ISO");
  p.punti(s, [
    "Una sola ISO per tutti i ruoli: si sceglie il componente nell'installatore guidato",
    "Installazione automatica: la chiavetta con etichetta EDUWISPDATA contiene le risposte per tutte le macchine (riconosciute dal MAC)",
    "La chiavetta si prepara su Linux, Windows o Mac con lo strumento eduwisp-risposte; le password ci sono solo come impronta",
    "Alla fine le credenziali cifrate vengono salvate anche sulla chiavetta",
    "Poi i playbook Ansible collegano i server tra loro (documentati in Amministrazione IT)",
  ], 0.55, 1.5, 12.2, 4.8, 17);
  s = p.pagina("Amministrazione della piattaforma");
  p.web(s, "web-amministrazione", 0.6, 1.45, 8.0, "Portale web · tutti gli istituti");
  p.punti(s, ["Istituti, classi, studenti e dispositivi", "Registro delle operazioni, a catena", "«Vedi come»: in sola lettura e registrato", "Verifica in due passaggi obbligatoria", "Comuni ISTAT e ANPR già caricati", "Pagine, installatore e pannello in italiano e inglese"], 9.0, 1.5, 3.8, 4.8);
  s = p.pagina("Dashboard dei server");
  p.web(s, "dashboard-tutti", 0.55, 1.45, 5.95, "Tutti i server: cosa c'è da guardare", 760 / 1280);
  p.web(s, "dashboard-server", 6.85, 1.45, 5.95, "Un server: Lynis, aggiornamenti, dischi, backup", 760 / 1280);
  p.nota(s, "Solo rete di amministrazione, solo amministratore con verifica in due passaggi. La chiave di stato sui server lancia un solo comando, in sola lettura.", 5.6);
  s = p.pagina("Dashboard: azioni con conferma");
  p.web(s, "dashboard-azioni", 0.55, 1.45, 5.95, "Scheda Azioni: esito, ora e autore", 760 / 1280);
  p.web(s, "dashboard-conferma", 6.85, 1.45, 5.95, "Ogni azione chiede conferma", 760 / 1280);
  p.nota(s, "Aggiorna i pacchetti, backup adesso, ricarica il certificato, riavvia (nome e codice). Scheda Registri: avvisi delle ultime 24 ore, non salvati. Una chiave per azione, nessuna cancella dati.", 5.6);
  s = p.pagina("Dashboard: ripristinare da un backup");
  p.web(s, "dashboard-ripristina", 0.55, 1.45, 5.95, "Il backup si sceglie dall'elenco del server", 760 / 1280);
  p.web(s, "dashboard-ripristino-fatto", 6.85, 1.45, 5.95, "Esito nella scheda Azioni", 760 / 1280);
  p.nota(s, "Prima il server salva lo stato attuale; se qualcosa va storto ci torna da solo. Database, chiavi dell'istanza e file caricati. 10 minuti annullabili, email e voce nei log di sicurezza.", 5.6);

  s = p.pagina("Dashboard: reinstallare un server");
  p.web(s, "dashboard-reinstalla", 0.55, 1.45, 5.95, "Nome scritto a mano, nuovo codice, password della chiave", 760 / 1280);
  p.web(s, "dashboard-reinstalla-attesa", 6.85, 1.45, 5.95, "Parte dopo 10 minuti: si può annullare", 760 / 1280);
  p.nota(s, "Mai il server di backup. ISO firmata, controllata dalla dashboard e dal server; un solo avvio nell'installatore automatico. Email obbligatoria e voce nei log di sicurezza.", 5.6);
  s = p.pagina("Sicurezza");
  p.schede(s, [
    ["TLS sempre verificato", C.blu, "Anche nella rete locale: ogni collegamento controlla il certificato dell'altro capo."],
    ["Accessi", C.arancio, "Blocco dopo password sbagliate con email di cambio password, 2FA, SSH solo con chiave."],
    ["Notifiche ntfy", C.viola, "Server locale dietro nginx: messaggi vuoti, scrive solo il server, nessun servizio esterno."],
    ["Registro a catena", C.verde, "Controllo ogni giorno con verifica_registro; l'impronta arriva al backup con i log."],
  ], { colonne: 2 });
  s = p.pagina("Dati per le autorità");
  p.punti(s, [
    "Solo su richiesta scritta: manage.py estrai_per_autorita --richiesta … --operatore … --uscita …",
    "File leggibile solo da root, con impronta SHA-256 da riportare nel verbale di consegna",
    "Quanto estratto non viene più cancellato finché non si toglie il blocco (--sblocca)",
    "Dirigente e vicepresidi ricevono un'email, senza il contenuto",
    "Dopo la consegna il file si cancella dal server (shred -u)",
  ], 0.55, 1.5, 12.2, 4.8, 17);
  s = p.pagina("Beacon e mappa dei dispositivi");
  p.planimetria(s, "Planimetria importata da DXF, zone e beacon. In arrivo: mappa di tutti i dispositivi della scuola, anche senza connessione, visibile al dirigente.");
  s = p.pagina("Hardware: stima indicativa per un plesso");
  p.tabella(s, COSTI, [3.2, 6.8, 2.2]);
  p.nota(s, "Sugli Zyxel NWA50AX OpenWrt va installato prima di aggiornare il firmware originale.", 6.05);
  p.chiusura("Documentazione", "eduwisp.org/docs → Amministrazione IT\n" + DEMO);
} };
