import { formatDate } from "../utils/dateFormatter.js";

export const renderNews = (news, append = false) => {
  const newsList = document.querySelector("#news-list");

  if (!newsList) {
    console.error("Elemento #news-list non trovato");
    return;
  }

  // Svuota la lista solo al primo caricamento
  if (!append) {
    newsList.innerHTML = "";
  }

  news.forEach((item) => {
    const article = document.createElement("article");
    article.classList.add("news-card");

    // Titolo
    const title = document.createElement("h3");
    title.textContent = item.title || "Titolo non disponibile";

    // Autore
    const author = document.createElement("p");
    author.textContent = `Autore: ${item.by || "Sconosciuto"}`;

    // Data
    const date = document.createElement("p");
    date.textContent = `Data: ${formatDate(item.time)}`;

    // Punteggio
    const score = document.createElement("p");
    score.textContent = `Punteggio: ${item.score ?? 0}`;

    // Commenti
    const comments = document.createElement("p");
    comments.textContent = `Commenti: ${item.descendants ?? 0}`;

    // Link alla notizia o alla discussione Hacker News
    const link = document.createElement("a");

    if (item.url) {
      link.href = item.url;
      link.textContent = "Leggi la notizia ↗";
    } else {
      link.href = `https://news.ycombinator.com/item?id=${item.id}`;
      link.textContent = "Apri discussione su Hacker News ↗";
    }

    link.target = "_blank";
    link.rel = "noopener noreferrer";

    // Inserimento degli elementi nella card
    article.append(
      title,
      author,
      date,
      score,
      comments,
      link
    );

    newsList.append(article);
  });
};
