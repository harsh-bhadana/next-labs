import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import features from "../features.json";

describe("features.json catalog integrity", () => {
  it("contains unique specimen URLs", () => {
    const urls = features.map((f) => f.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("has required metadata fields on every specimen", () => {
    for (const feature of features) {
      expect(feature.feature_name.trim().length).toBeGreaterThan(0);
      expect(feature.category.trim().length).toBeGreaterThan(0);
      expect(feature.url.startsWith("{basepath}/")).toBe(true);
      expect(Array.isArray(feature.tech_used)).toBe(true);
      expect(feature.tech_used.length).toBeGreaterThan(0);
    }
  });

  it("maps every specimen URL to an existing route directory", () => {
    for (const feature of features) {
      const routePath = feature.url.replace("{basepath}/", "");
      const fullPath = path.join(process.cwd(), "app", routePath);
      expect(fs.existsSync(fullPath), `Missing route directory: app/${routePath}`).toBe(true);
    }
  });
});
