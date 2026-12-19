import { getNewsById } from "../api/newsRepository.js";

export const getNewsBatch = async (
  ids,
  startIndex = 0,
  pageSize = 10
) => {
  // Seleziona gli ID della pagina corrente
  const selectedIds = ids.slice(
    startIndex,
    startIndex + pageSize
  );

  // Attende il completamento di tutte le richieste
  const results = await Promise.allSettled(
    selectedIds.map(id => getNewsById(id))
  );

  // Conta le richieste fallite
  const failedCount = results.filter(
    result => result.status === "rejected"
  ).length;

  // Recupera soltanto le richieste riuscite
  const news = results
    .filter(result => result.status === "fulfilled")
    .map(result => result.value)
    .filter(item =>
      item &&
      !item.deleted &&
      !item.dead &&
      item.title
    );

  return {
    news,
    failedCount,
    nextIndex: startIndex + selectedIds.length,
    hasMore: startIndex + selectedIds.length < ids.length
  };
};
