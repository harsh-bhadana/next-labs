"use server";

import { revalidateTag } from "next/cache";

export async function invalidateCacheTag(tag: "metrics" | "catalog" | "all") {
  if (tag === "metrics" || tag === "all") {
    revalidateTag("lab-metrics", "max");
  }
  if (tag === "catalog" || tag === "all") {
    revalidateTag("lab-catalog", "max");
  }
  return {
    invalidated: tag,
    at: new Date().toISOString(),
  };
}
