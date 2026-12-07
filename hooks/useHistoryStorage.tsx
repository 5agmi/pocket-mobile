import { useEffect, useRef, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { useDispatch } from "react-redux";
import { setBaseURL } from "@/features/baseQuery";

const STORAGE_KEY = "connection_history"
export type HistoryState = Record<string, string>

function cleanUrl(raw: string): string {
  const s = raw.trim().replace(/\/+$/, "");
  if (!s) return "";
  return /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(s) ? s : `http://${s}`;
}

function isHistoryState(value: unknown): value is HistoryState {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every((v) => typeof v === "string")
  );
}

export default function useHistoryStorage() {
  const [history, setHistory] = useState<HistoryState>({})
  const [loading, setLoading] = useState<boolean>(true)

  const dispatch = useDispatch()
  const historyRef = useRef<HistoryState>(history)

  // Load history from AsyncStorage on component mount
  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY).then(raw => {
      if (!raw) return

      const parsed: unknown = JSON.parse(raw)
      if (isHistoryState(parsed)) {
        historyRef.current = parsed
        setHistory(parsed)
      }
    })
      .catch((e) => console.error('Failed to load history from AsyncStorage', e))
      .finally(() => setLoading(false))
  }, [])

  const writeHistory = async (next: HistoryState) => {
    historyRef.current = next
    setHistory(next)

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {
      console.error("Failed to save history:", e);
    }
  }

  const makeEntry = async (rawUrl: string): Promise<string | null> => {
    const url = cleanUrl(rawUrl)
    if (!url) return null

    const current = historyRef.current
    if (!Object.hasOwn(current, url)) writeHistory({ ...current, [url]: url })

    dispatch(setBaseURL(url))
    return url
  }

  const dropEntry = async (rawUrl: string): Promise<void> => {
    const url = cleanUrl(rawUrl)
    const current = historyRef.current
    if (!url || !Object.hasOwn(current, url)) return

    const nextHistory = { ...current }
    delete nextHistory[url]
    await writeHistory(nextHistory)
  }

  return { history, loading, makeEntry, dropEntry }
}