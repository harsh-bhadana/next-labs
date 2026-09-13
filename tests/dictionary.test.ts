import { describe, it, expect, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { getDictionary } from "../lib/get-dictionary";

describe("getDictionary", () => {
  it("loads English, Spanish, and French dictionaries", async () => {
    const [en, es, fr] = await Promise.all([
      getDictionary("en"),
      getDictionary("es"),
      getDictionary("fr"),
    ]);

    expect(en).toBeTruthy();
    expect(es).toBeTruthy();
    expect(fr).toBeTruthy();
  });
});
