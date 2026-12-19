# Tongue Tech News

**Il futuro, spiegato bene.**

Tongue Tech News è una web application che permette di consultare le ultime notizie dal mondo della tecnologia attraverso l'integrazione con le API pubbliche di Hacker News.

## Funzionalità

- Recupero delle ultime notizie da Hacker News.
- Visualizzazione di titolo, autore, data, punteggio e numero di commenti.
- Collegamento alla notizia originale o alla discussione su Hacker News.
- Caricamento progressivo di 10 notizie alla volta.
- Gestione degli errori durante il recupero dei dati.
- Interfaccia responsive.

## Tecnologie utilizzate

- JavaScript ES6+
- Vite
- Axios
- HTML5
- CSS3
- ES Modules
- Vitest

## Architettura

Il progetto utilizza il **Repository Pattern** per separare l'accesso ai dati dalla logica applicativa.

```text
src/
├── css/
│   └── style.css
├── js/
│   ├── api/
│   │   └── newsRepository.js
│   ├── components/
│   │   └── newsRenderer.js
│   ├── services/
│   │   └── newsService.js
│   ├── state/
│   │   └── appState.js
│   └── utils/
│       └── dateFormatter.js
└── main.js

tests/
├── dateFormatter.test.js
└── newsService.test.js
```

## API

Il progetto utilizza la [Hacker News API](https://github.com/HackerNews/API).

Gli endpoint principali utilizzati sono:

- `newstories.json`: recupera gli identificativi delle ultime notizie.
- `item/{id}.json`: recupera i dettagli di una singola notizia.

## Installazione

Clona il repository:

```bash
git clone https://github.com/aangelicaricci/tongue-tech-news.git
```

Entra nella cartella:

```bash
cd tongue-tech-news
```

Installa le dipendenze:

```bash
npm install
```

Avvia il server di sviluppo:

```bash
npm run dev
```

## Test

Esegui i test automatici con:

```bash
npm test -- --run
```

## Build

Per generare la versione di produzione:

```bash
npm run build
```

I file ottimizzati vengono generati nella cartella `dist/`.

## Demo online

**Coming soon** – Link alla versione pubblicata.

## Autrice

Progetto realizzato nell'ambito del percorso formativo JavaScript Advanced.

## Licenza

Progetto sviluppato a scopo didattico.
