export type FeedbackKind = "selection" | "focus" | "loading" | "warning" | "error";
export interface InteractionFeedback { kind: FeedbackKind; message: string; timestamp: number; }
export function createFeedback(kind: FeedbackKind, message: string, now = Date.now()): InteractionFeedback {
  return { kind, message: message.trim(), timestamp: now };
}
export function feedbackIsRecent(item: InteractionFeedback, now = Date.now(), ttlMs = 4000): boolean {
  return now >= item.timestamp && now - item.timestamp <= ttlMs;
}