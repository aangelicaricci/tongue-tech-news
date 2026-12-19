import { describe, it, expect, vi, beforeEach } from "vitest";

import { getNewsById } from "../src/js/api/newsRepository.js";
import { getNewsBatch } from "../src/js/services/newsService.js";

// Simuliamo il repository: non verranno effettuate chiamate HTTP
vi.mock("../src/js/api/newsRepository.js", () => ({
  getNewsById: vi.fn()
}));

describe("getNewsBatch", () => {

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("recupera un gruppo di 10 notizie", async () => {
    getNewsById.mockImplementation(async (id) => ({
      id,
      title: `Notizia ${id}`
    }));

    const ids = Array.from({ length: 20 }, (_, index) => index + 1);

    const result = await getNewsBatch(ids, 0, 10);

    expect(result.news).toHaveLength(10);
    expect(result.nextIndex).toBe(10);
    expect(result.hasMore).toBe(true);
    expect(result.failedCount).toBe(0);
  });

  it("esclude le notizie eliminate o non disponibili", async () => {
    getNewsById.mockImplementation(async (id) => {
      if (id === 1) return null;
      if (id === 2) return { id, deleted: true };
      if (id === 3) return { id, dead: true };

      return { id, title: `Notizia ${id}` };
    });

    const result = await getNewsBatch([1, 2, 3, 4, 5], 0, 5);

    expect(result.news).toHaveLength(2);
    expect(result.news.map(item => item.id)).toEqual([4, 5]);
    expect(result.failedCount).toBe(0);
  });

  it("segnala quando non ci sono altre notizie", async () => {
    getNewsById.mockImplementation(async (id) => ({
      id,
      title: `Notizia ${id}`
    }));

    const ids = [101, 102, 103];

    const result = await getNewsBatch(ids, 0, 3);

    expect(result.news).toHaveLength(3);
    expect(result.nextIndex).toBe(3);
    expect(result.hasMore).toBe(false);
    expect(result.failedCount).toBe(0);
  });

  it("continua il caricamento anche se una richiesta fallisce", async () => {
    getNewsById.mockImplementation(async (id) => {
      if (id === 2) {
        throw new Error("Errore di rete");
      }

      return {
        id,
        title: `Notizia ${id}`
      };
    });

    const result = await getNewsBatch([1, 2, 3], 0, 3);

    expect(result.news).toHaveLength(2);
    expect(result.news.map(item => item.id)).toEqual([1, 3]);
    expect(result.failedCount).toBe(1);
    expect(result.nextIndex).toBe(3);
    expect(result.hasMore).toBe(false);
  });

});
