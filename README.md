# TUBUK

**Your personal catalogue.**  
A simple, local-first space to organize books, comics, magazines, music, films and other collections.

## Features

- Dedicated fields for different item types
- ISBN scanning and book data lookup
- Search, filters, sorting, grouping and multi-selection
- Light and dark appearance
- Responsive interface for mobile and desktop
- PDF, TXT and JSON export, plus backup import
- Open and browse catalogues shared directly as files

## Getting started

Open [TUBUK](https://qc-17.github.io/TUBUK/) in your browser and start adding items.

Your catalogue and preferences are stored locally in your browser. Export a JSON or encrypted .cic backup regularly, especially before changing device or browser.

## Sharing a catalogue

1. In TUBUK, open **Settings** and choose **Export JSON backup**.
2. Send the downloaded file as an email attachment or through another file-sharing service you choose.
3. The recipient can inspect it with [Open TUBUK](https://qc-17.github.io/TUBUK/open.html).
4. To add the received catalogue to their own collection, they can import the JSON file from Settings. Importing replaces the catalogue currently stored on that device, so they should export a backup first.

TUBUK does not host online catalogues, manage user accounts, collect email addresses or send messages. Email and file transfer are handled directly by each user through their chosen provider.

---

# TUBUK

**Il tuo catalogo personale.**  
Uno spazio semplice e locale per organizzare libri, fumetti, riviste, musica, film e altre collezioni.

## Funzionalità

- Campi dedicati alle diverse tipologie di elementi
- Scansione ISBN e recupero dei dati dei libri
- Ricerca, filtri, ordinamento, raggruppamento e selezione multipla
- Modalità chiara e scura
- Interfaccia adattiva per smartphone e desktop
- Esportazione PDF, TXT e JSON, con importazione dei backup
- Apertura e consultazione di cataloghi condivisi direttamente come file

## Per iniziare

Apri [TUBUK](https://qc-17.github.io/TUBUK/) nel browser e inizia ad aggiungere elementi.

Il catalogo e le preferenze vengono salvati localmente nel browser. Esporta periodicamente un backup JSON o .cic, soprattutto prima di cambiare dispositivo o browser.

## Condividere un catalogo

1. In TUBUK, apri **Impostazioni** e scegli **Esporta backup JSON**.
2. Invia il file scaricato come allegato email o tramite un altro servizio di trasferimento scelto da te.
3. Il destinatario può consultarlo con [Open TUBUK](https://qc-17.github.io/TUBUK/open.html).
4. Per aggiungerlo alla propria raccolta, può importare il file JSON dalle impostazioni. L'importazione sostituisce il catalogo presente sul dispositivo: è consigliabile esportare prima una copia di sicurezza.

TUBUK non ospita cataloghi online, non gestisce account, non raccoglie indirizzi email e non invia messaggi. La posta elettronica e il trasferimento dei file sono gestiti direttamente da ciascun utente tramite il servizio che preferisce.

---

**License / Licenza:** [GNU General Public License v3.0](LICENSE)  
**Repository:** [Qc-17/TUBUK](https://github.com/Qc-17/TUBUK)


## Struttura del progetto

```text
TUBUK/
├── index.html              # Homepage
├── tubuk.html               # Catalogo personale
├── open.html                # Apertura cataloghi condivisi
├── settings.html            # Impostazioni
├── statistics.html          # Statistiche
├── assets/
│   ├── css/
│   │   └── cataloghoo.css
│   ├── images/
│   │   └── logo.png
│   └── js/
│       ├── app.js
│       ├── open.js
│       ├── settings.js
│       ├── statistics.js
│       └── pdf.js
├── LICENSE
└── README.md
```

Le pagine HTML restano nella cartella principale per mantenere semplici gli indirizzi di GitHub Pages; fogli di stile, script e immagini sono raccolti in `assets/`.

## Codice sorgente e licenza

TUBUK è distribuito secondo la **GNU General Public License v3.0 (GPL-3.0)**. Puoi consultare, scaricare, modificare e ridistribuire il progetto nel rispetto dei termini della licenza.

- [Repository GitHub](https://github.com/Qc-17/TUBUK)
- [Scarica il codice sorgente in ZIP](https://github.com/Qc-17/TUBUK/archive/refs/heads/main.zip)
- [Testo completo della GPL-3.0](https://www.gnu.org/licenses/gpl-3.0.html)
