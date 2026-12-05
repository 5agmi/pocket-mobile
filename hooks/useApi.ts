import Axios from 'axios'
import { useState } from 'react'

interface ApiHook {
    (baseURL: string): void
}

// apis: getFeeds, getFeed, resetFeed
const useApi: ApiHook = (baseURL) => {
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const { signal } = new AbortController()
    const instance = Axios.create({ baseURL, timeout: 10000, })

    const getFeeds = async (params) => {
        if (loading || error) return
        setLoading(true)
        setError(null)

        try {
            const response = await instance.get('/media', { params, signal })
            

        } catch (err) {

        } finally {
            setLoading(false)
            setError(null)
        }
    }

}

export default useApi