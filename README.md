# EduWISP — Presentazioni

🇬🇧 *English below.*

Presentazioni di EduWISP generate da codice ([pptxgenjs](https://github.com/gitbrent/PptxGenJS)):
a ogni rilascio i file `.pptx` sono scaricabili dalla pagina dei rilasci.

| Presentazione | Per chi | Sorgente |
|---|---|---|
| EduWISP-progetto | Dirigenti, enti, chi decide se adottarlo | [progetto.js](presentazioni/progetto.js) |
| EduWISP-reparto-IT | Amministratori IT | [it.js](presentazioni/it.js) |
| EduWISP-docenti | Docenti, coordinatori, dirigenza | [docenti.js](presentazioni/docenti.js) |
| EduWISP-famiglie | Genitori | [famiglia.js](presentazioni/famiglia.js) |
| EduWISP-studenti | Studenti | [studenti.js](presentazioni/studenti.js) |

Stile e dati comuni (versioni, costi, indirizzi della demo) stanno in [comune.js](comune.js):
si cambiano lì una volta sola. Le schermate in `img/` vengono dalla demo pubblica e contengono
**solo dati fittizi**.

**Regola del progetto:** ogni modifica a EduWISP va riportata anche qui, oltre che nella
documentazione del sito.

Per generarle in locale: `npm install && npm run build` (escono in `build/`).

Licenza: [CC BY-SA 4.0](LICENSE).

## English

EduWISP slide decks (project, IT department, teachers, families, students) generated from code.
Shared style and data are in `comune.js`. Screenshots contain only fictitious demo data.
