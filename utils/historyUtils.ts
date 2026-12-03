import { HistoryState } from "@/hooks/useHistoryStorage"

export function cleanUrl(raw: string): string {
  const s = raw.trim().replace(/\/+$/, "");
  if (!s) return "";
  return /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(s) ? s : `http://${s}`;
}

export function isHistoryState(value: unknown): value is HistoryState {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((v) => typeof v === "string")
  );
}