"use server";

import { after } from "next/server";
import { revalidatePath } from "next/cache";

export interface AuditEntry {
  id: string;
  event: string;
  respondedAt: string;
  processedAt: string;
  delayMs: number;
}

const globalForAudit = globalThis as typeof globalThis & {
  __nextLabsAuditLog?: AuditEntry[];
};

const auditLog: AuditEntry[] = globalForAudit.__nextLabsAuditLog ?? [];
globalForAudit.__nextLabsAuditLog = auditLog;

export async function getAuditLog(): Promise<AuditEntry[]> {
  return [...auditLog];
}

export async function triggerAfterTask(formData: FormData) {
  const eventName = String(formData.get("event") || "user.action.ping").trim();
  const respondedAt = new Date().toISOString();
  const id = Math.random().toString(36).slice(2, 10);

  after(async () => {
    const delayMs = 600 + Math.floor(Math.random() * 600);
    await new Promise((resolve) => setTimeout(resolve, delayMs));
    auditLog.unshift({
      id,
      event: eventName,
      respondedAt,
      processedAt: new Date().toISOString(),
      delayMs,
    });
    if (auditLog.length > 15) {
      auditLog.length = 15;
    }
  });

  revalidatePath("/the-rendering/after-tasks");
  return {
    id,
    event: eventName,
    respondedAt,
  };
}
