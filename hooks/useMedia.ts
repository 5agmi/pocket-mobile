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
    const [offset, setOffset] = useState<number>(0)
    const [isRefreshing, setRefreshing] = useState(false)
    const [refreshCount, setRefreshCount] = useState<number>(0)
    const loadingRef = useRef<boolean>(false)

    const { media } = useLocalSearchParams<{ media?: string[] }>()
    const baseURL = useSelector((state: RootState) => state.baseurl.baseURL)
    const abortControllerRef = useRef<AbortController | null>(null)

    const newMedia = media?.slice(1) ?? []
    const pathname = newMedia.length === 0 ? '/' : newMedia.join('/')

    const params = { pathname, limit, offset, ...filter }

    const fetchData = useCallback(async () => {
        abortControllerRef.current?.abort()
        if (!filter || filterLoading || loadingRef.current) return

        const controller = new AbortController()
        abortControllerRef.current = controller

        loadingRef.current = true
        setLoading(true)
        setIsError(false)
        setError(null)

        try {
            const response = await axios.get(`${baseURL}/api/media`, { params, signal: controller.signal })
            const { data, hasMore } = response.data as FeedResponse

            setData(prev => [...prev, ...data])
            setHasMore(hasMore)
        } catch (e) {
            if (isCancel(e)) return

            setIsError(true)
            setError(getErrorMessage(e))
        } finally {
            if (abortControllerRef.current === controller) {
                loadingRef.current = false
                setLoading(false)
                setRefreshing(false)
            }
        }
    }, [filter, filterLoading, offset, pathname, baseURL, refreshCount])

    const loadMore = () => {
        if (loadingRef.current || !hasMore) return
        setOffset(prev => prev + limit)
    }

    useEffect(() => {
        return () => {
            abortControllerRef.current?.abort()
        }
    }, [])

    useEffect(() => {
        fetchData()
    }, [fetchData])

    const refresh = () => {
        setRefreshing(true)
        setData([])
        setHasMore(false)
        setOffset(0)
        setRefreshCount(prev => prev + 1)
    }

    return { data, filter, loading, isError, error, isRefreshing, filterLoading, updateFilter, refresh, loadMore }
}