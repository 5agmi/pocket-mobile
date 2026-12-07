import { useCallback, useEffect, useRef, useState } from "react"
import { DataType } from "@/types/core"
import useFilter from "./useFilter"
import { useLocalSearchParams } from "expo-router"
import { useSelector } from "react-redux"
import { RootState } from "@/store"
import axios, { AxiosError, isAxiosError, isCancel } from "axios"
import { FeedResponse } from "./types"

const limit = 7

const getErrorMessage = (err: unknown): string => {
    if (isAxiosError(err)) {
        const axiosErr = err as AxiosError<{ message?: string }>
        if (axiosErr.code === 'ERR_CANCELED') {
            return 'Request cancelled'
        }
        return axiosErr.response?.data?.message || axiosErr.message || 'Request failed'
    }
    if (err instanceof Error) {
        return err.message
    }
    return 'An unexpected error occurred'
}

export default function useMedia() {
    const [loading, setLoading] = useState<boolean>(false)
    const [isError, setIsError] = useState<boolean>(false)
    const [error, setError] = useState<string | null>(null)
    const [data, setData] = useState<DataType[]>([])
    const [hasMore, setHasMore] = useState<boolean>(false)
    const [filter, updateFilter, filterLoading] = useFilter()
    const offsetRef = useRef(0)
    const [isRefreshing, setRefreshing] = useState(false)

    const { media } = useLocalSearchParams<{ media?: string[] }>()
    const baseURL = useSelector((state: RootState) => state.baseurl.baseURL)
    const abortControllerRef = useRef<AbortController | null>(null)

    const newMedia = media?.slice(1) ?? []
    const pathname = newMedia.length === 0 ? '/' : newMedia.join('/')

    const params = {
        pathname, limit, ...filter,
        offset: offsetRef.current
    }

    const fetchData = useCallback(async () => {
        if (!filter || filterLoading || loading) return

        abortControllerRef.current?.abort()
        const controller = new AbortController()
        abortControllerRef.current = controller

        setLoading(true)
        setIsError(false)
        setError(null)

        try {
            const response = await axios.get(`${baseURL}/media`, { params, signal: controller.signal })
            const { data, hasMore } = await response.data as FeedResponse

            setData(prev => [...prev, ...data])
            setHasMore(hasMore)
        } catch (e) {
            if (isCancel(e)) return

            setIsError(true)
            setError(getErrorMessage(e))
        } finally {
            if (abortControllerRef.current === controller) setLoading(false)
        }
    }, [filter, data])

    const loadMore = async () => {
        if (!hasMore) return

        offsetRef.current += limit
        await fetchData()
    }

    useEffect(() => {
        fetchData()
        return () => {
            abortControllerRef.current?.abort()
        }
    }, [])

    const refresh = async () => {
        setRefreshing(true)
        setData([])
        setHasMore(false)
        offsetRef.current = 0
        await fetchData()
        setRefreshing(false)
    }

    return { data, filter, loading, isError, error, isRefreshing, updateFilter, refresh, loadMore }
}