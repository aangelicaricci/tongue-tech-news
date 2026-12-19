# Tongue Tech News

**Il futuro, spiegato bene.**

Tongue Tech News è una web application che permette di consultare le ultime notizie dal mondo della tecnologia attraverso l'integrazione con le API pubbliche di Hacker News.

L'applicazione offre un'interfaccia semplice e responsive, con caricamento progressivo delle notizie e collegamenti alle fonti originali.

## Demo online

La versione online del progetto è disponibile qui:

**[Tongue Tech News – Apri l'applicazione](https://tongue-tech-news-prj.netlify.app/)**

## Repository GitHub

Il codice sorgente è disponibile su GitHub:

**[GitHub – Tongue Tech News](https://github.com/aangelicaricci/tongue-tech-news)**

## Funzionalità

- Recupero delle ultime notizie da Hacker News.
- Visualizzazione di titolo, autore, data, punteggio e numero di commenti.
- Collegamento alla notizia originale o alla discussione su Hacker News.
- Caricamento progressivo di 10 notizie alla volta.
- Gestione degli errori durante il recupero dei dati.
- Esclusione delle notizie eliminate o non disponibili.
- Interfaccia responsive, adattabile a desktop, tablet e dispositivi mobili.

## Tecnologie utilizzate

- **JavaScript ES6+** – Logica applicativa.
- **Vite** – Ambiente di sviluppo e build.
- **Axios** – Gestione delle richieste HTTP.
- **HTML5** – Struttura della pagina.
- **CSS3** – Stile e layout responsive.
- **ES Modules** – Organizzazione del codice in moduli.
- **Vitest** – Test automatici.

## Architettura del progetto

Il progetto utilizza il **Repository Pattern** per separare l'accesso ai dati dalla logica applicativa.

La struttura è organizzata in moduli, ciascuno con una responsabilità specifica:

```text
tongue-tech-news/
│
├── public/
│
├── src/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   ├── api/
│   │   │   └── newsRepository.js
│   │   │
│   │   ├── components/
│   │   │   └── newsRenderer.js
│   │   │
│   │   ├── services/
│   │   │   └── newsService.js
│   │   │
│   │   ├── state/
│   │   │   └── appState.js
│   │   │
│   │   └── utils/
│   │       └── dateFormatter.js
│   │
│   └── main.js
│
├── tests/
│   ├── dateFormatter.test.js
│   └── newsService.test.js
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

### Responsabilità dei moduli

- **newsRepository.js:** gestisce le richieste alla Hacker News API.
- **newsService.js:** gestisce il recupero delle notizie, la paginazione e gli errori.
- **newsRenderer.js:** si occupa della visualizzazione delle notizie nell'interfaccia.
- **appState.js:** mantiene lo stato centrale dell'applicazione.
- **dateFormatter.js:** converte i timestamp Unix in date leggibili.
- **main.js:** coordina i moduli e gestisce il funzionamento dell'applicazione.

## API utilizzata

Il progetto utilizza la [Hacker News API](https://github.com/HackerNews/API).

Gli endpoint principali utilizzati sono:

- `newstories.json`: recupera gli identificativi delle ultime notizie.
- `item/{id}.json`: recupera i dettagli di una singola notizia.

Le richieste vengono effettuate in modo asincrono utilizzando Axios.

## Installazione e avvio

Per eseguire il progetto in locale, segui questi passaggi.

### 1. Clona il repository

```bash
git clone https://github.com/aangelicaricci/tongue-tech-news.git
```

### 2. Entra nella cartella del progetto

```bash
cd tongue-tech-news
```

### 3. Installa le dipendenze

```bash
npm install
```

### 4. Avvia il server di sviluppo

```bash
npm run dev
```

Apri nel browser l'indirizzo locale indicato da Vite, normalmente:

`http://localhost:5173/`

## Test automatici

Il progetto utilizza Vitest per verificare il corretto funzionamento dei principali moduli.

Per eseguire tutti i test:

```bash
npm test -- --run
```

I test verificano, tra le altre cose:

- Il recupero dei gruppi di notizie.
- L'esclusione delle notizie eliminate o non disponibili.
- La gestione delle richieste fallite.
- La formattazione delle date.

## Build di produzione

Per generare la versione ottimizzata dell'applicazione:

```bash
npm run build
```

I file pronti per la pubblicazione vengono generati nella cartella `dist/`.

## Deployment

L'applicazione è pubblicata gratuitamente su **Netlify**:

https://tongue-tech-news-prj.netlify.app/

Il deployment è collegato al repository GitHub e utilizza:

- Build command: `npm run build`
- Publish directory: `dist`
- Branch: `main`

## Autrice

Progetto realizzato nell'ambito del percorso formativo **JavaScript Advanced**.

## Licenza

Progetto sviluppato a scopo didattico.