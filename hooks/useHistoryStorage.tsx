import { useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { HistoryState, LoadHistoryInterface } from "./types"
import { useDispatch } from "react-redux";
import { setBaseURL } from "@/features/baseQuery";

const STORAGE_KEY = "connection_history"

function isHistoryState(value: unknown): value is HistoryState {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    return false;
  }
  return Object.values(value).every((v) => typeof v === 'string');
}

const loadHistory: LoadHistoryInterface = async (storageKey, setHistory, setLoading) => {
  try {
    const storedHistory = await AsyncStorage.getItem(storageKey);
    if (storedHistory !== null) {
      const parsed: unknown = JSON.parse(storedHistory);

      if (isHistoryState(parsed)) setHistory(parsed)
      else console.warn('Stored history did not match HistoryState shape')
    }
  } catch (e) {
    console.error('Failed to load history from AsyncStorage', e);
  } finally {
    setLoading(false);
  }
};

export default function useHistoryStorage() {
  const [history, setHistory] = useState<HistoryState>({})
  const [loading, setLoading] = useState<boolean>(true)

  const dispatch = useDispatch()

  const saveHistory = async () => {
    if (!loading) {
      setLoading(true)

      try {
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history))
      } catch (e) {
        console.error("Failed to save history to AsyncStorage", e)
      } finally {
        setLoading(false)
      }
    }
  }

  // Load history from AsyncStorage on component mount
  useEffect(() => {
    loadHistory(STORAGE_KEY, setHistory, setLoading)
  }, [])

  // Insert history entry if not exist
  const makeEntry = (url: string) => {
    // checking if entry already exists, if not...
    const isEntryExist = Object.keys(history).length !== 0 || Object.hasOwn(history, url)
    if (!isEntryExist) {
      setHistory(prev => ({ ...prev, [url]: url }))
      saveHistory()
    }

    dispatch(setBaseURL(url))
  };

  const dropEntry = async (url: string): Promise<void> => {
    const isEntryExist = Object.keys(history).length !== 0 || Object.hasOwn(history, url)
    if (!isEntryExist) return

    setHistory(prev => {
      const newHistory = { ...prev };
      delete newHistory[url];
      return newHistory;
    })

    saveHistory()
  };

  return { history, loading, makeEntry, dropEntry }
}