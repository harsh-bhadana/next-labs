export interface StreamMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
  resolvedInMs: number;
}

export function fetchMetricStream(
  id: string,
  label: string,
  value: string,
  detail: string,
  delayMs: number
): Promise<StreamMetric> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ id, label, value, detail, resolvedInMs: delayMs });
    }, delayMs);
  });
}
