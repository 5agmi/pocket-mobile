import { Dispatch, SetStateAction } from "react"

// Define the type for the history object
export type HistoryState = Record<string, string>;

type SetHistoryType = Dispatch<SetStateAction<HistoryState>>;
type SetLoadingType = Dispatch<SetStateAction<boolean>>;

export interface LoadHistoryInterface {
  (
    storageKey: string,
    setHistory: SetHistoryType,
    setLoading: SetLoadingType
  ): Promise<void>;
}
