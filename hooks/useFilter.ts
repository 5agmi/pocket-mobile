import { useCallback, useEffect, useState } from "react"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { FilterState } from "@/types/core"

const FILTER_KEY = "filter"

const DEFAULT_FILTER: FilterState = {
    type: "name",
    order: "ascending",
    dirFirst: false,
}

interface UpdateFilter {
    (next: FilterState | ((prev: FilterState) => FilterState)): Promise<void>
}

const useFilter = (): [FilterState, UpdateFilter, boolean] => {
    const [loading, setLoading] = useState<boolean>(true)
    const [filter, setFilter] = useState<FilterState>(DEFAULT_FILTER)

    useEffect(() => {
        let active = true

        const initFilter = async () => {
            try {
                const stored = await AsyncStorage.getItem(FILTER_KEY)

                if (stored) {
                    const parsed = JSON.parse(stored) as Partial<FilterState>
                    if (active) {
                        // Merge with defaults in case new fields were added to FilterState
                        setFilter({ ...DEFAULT_FILTER, ...parsed })
                    }
                } else {
                    await AsyncStorage.setItem(FILTER_KEY, JSON.stringify(DEFAULT_FILTER))
                }
            } catch (err) {
                console.error("Failed to load filter:", err)
            } finally {
                if (active) {
                    setLoading(false)
                }
            }
        }

        initFilter()

        return () => {
            active = false
        }
    }, [])

    const update = useCallback(async (next: FilterState | ((prev: FilterState) => FilterState)) => {
        setFilter((prev) => {
            const resolved = typeof next === "function" ? next(prev) : next
            AsyncStorage.setItem(FILTER_KEY, JSON.stringify(resolved))
                .catch(err => console.error("Failed to save filter:", err))
            return resolved
        })
    }, [])

    return [filter, update, loading]
}

export default useFilter