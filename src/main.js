import "./css/style.css";

import { getNewsIds } from "./js/api/newsRepository.js";
import { getNewsBatch } from "./js/services/newsService.js";
import { renderNews } from "./js/components/newsRenderer.js";
import { state } from "./js/state/appState.js";

// Riferimenti agli elementi HTML
const loadMoreButton = document.querySelector("#load-more");
const statusMessage = document.querySelector("#status-message");

// Verifica degli elementi necessari
if (!loadMoreButton || !statusMessage) {
  throw new Error("Elementi HTML necessari non trovati.");
}

// Gestione dei messaggi dell'interfaccia
const showStatus = (message) => {
  statusMessage.textContent = message;
};

// Aggiornamento del pulsante
const updateButton = (text, disabled) => {
  loadMoreButton.textContent = text;
  loadMoreButton.disabled = disabled;
};

// Caricamento delle notizie
const loadNews = async (append = false) => {

  // Evita richieste multiple contemporanee
  if (state.isLoading || !state.hasMore) {
    return;
  }

  try {
    state.isLoading = true;

    updateButton("Caricamento...", true);
    showStatus("Caricamento delle notizie...");

    // Recupera gli ID soltanto al primo caricamento
    if (state.newsIds.length === 0) {
      state.newsIds = await getNewsIds();

      if (!Array.isArray(state.newsIds)) {
        throw new Error("La risposta API non contiene una lista valida.");
      }
    }

    // Recupera il gruppo successivo di notizie
    const result = await getNewsBatch(
      state.newsIds,
      state.currentIndex,
      state.pageSize
    );

    // Aggiorna lo stato centrale
    state.news.push(...result.news);
    state.currentIndex = result.nextIndex;
    state.hasMore = result.hasMore;

    // Visualizza le notizie
    renderNews(result.news, append);

    // Aggiorna il messaggio di stato
    if (result.failedCount > 0) {
      showStatus(
        `${result.failedCount} notizie non sono state caricate.`
      );
    } else if (!state.hasMore) {
      showStatus("Hai raggiunto la fine delle notizie disponibili.");
    } else {
      showStatus("");
    }

    // Aggiorna il pulsante
    if (state.hasMore) {
      updateButton("Carica altre notizie ↓", false);
    } else {
      updateButton("Nessun'altra notizia", true);
    }

  } catch (error) {
    console.error("Errore nel caricamento:", error);

    showStatus(
      "Si è verificato un errore. Controlla la connessione e riprova."
    );

    updateButton("Riprova", false);

  } finally {
    state.isLoading = false;

    // Il pulsante rimane utilizzabile dopo un errore,
    // ma viene disabilitato quando non ci sono altre notizie.
    if (state.hasMore && loadMoreButton.textContent !== "Riprova") {
      loadMoreButton.disabled = false;
    }
  }
};

// Evento click sul pulsante
loadMoreButton.addEventListener("click", () => {
  const isFirstLoad = state.news.length === 0;
  loadNews(!isFirstLoad);
});

// Avvio applicazione
loadNews(false);
