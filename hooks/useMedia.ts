import { useRef, useState } from "react"
import { DataType } from "./types"
import useFilter from "./useFilter"
import { useLocalSearchParams } from "expo-router"


const limit = 7

export default function useGetMedia() {
    const [data, setData] = useState<DataType[]>([])
    const [hasMore, setHasMore] = useState<boolean>(false)
    const [filter, update, loading] = useFilter()
    const offsetRef = useRef(0)
    // const [isRefreshing, setRefreshing] = useState(false)
    const { media } = useLocalSearchParams<{ media?: string[] }>()

    const pathname = media?.join('/')

}