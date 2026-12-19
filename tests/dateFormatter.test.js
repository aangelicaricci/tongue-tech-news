import { describe, it, expect } from "vitest";
import { formatDate } from "../src/js/utils/dateFormatter.js";

describe("formatDate", () => {

  it("converte un timestamp valido in una data leggibile", () => {
    const timestamp = 1797619934;

    const result = formatDate(timestamp);

    expect(result).toContain("2026");
    expect(result).toContain(":");
  });

  it("restituisce un messaggio se il timestamp è assente", () => {
    expect(formatDate(null)).toBe("Data non disponibile");
  });

  it("restituisce un messaggio se il timestamp non è valido", () => {
    expect(formatDate(NaN)).toBe("Data non disponibile");
  });

});
