import { describe, it, expect, vi } from "vitest";
vi.mock("server-only", () => ({}));
import { telemetry } from "../lib/telemetry";

describe("telemetry store", () => {
  it("records and returns trace entries", () => {
    const before = telemetry.getTraces().length;
    telemetry.record({
      type: "render",
      name: "Vitest Probe",
      duration: 12.5,
      metadata: { env: "test" },
    });
    const traces = telemetry.getTraces();
    expect(traces.length).toBeGreaterThanOrEqual(Math.min(before + 1, 50));
    expect(traces[0]?.name).toBe("Vitest Probe");
    expect(traces[0]?.duration).toBe(12.5);
  });
});
