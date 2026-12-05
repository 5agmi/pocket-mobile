import { createApi } from "@reduxjs/toolkit/query/react"
import { getBaseQuery as baseQuery } from "@/features/baseQuery"
// import { filterInterface } from "@/types/types"

export const mediaApi = createApi({
    reducerPath: 'media-api',
    baseQuery,
    endpoints: builder => ({
        getMedia: builder.query({
            query: params => ({
                url: '/media',
                params
            })
        }),
        getSelectedMedia: builder.query({
            query: ({id, params}) => ({
                url: `/media/${id}`,
                params
            })
        }),
        resetMedia: builder.mutation({
            query: params => ({
                url: '/media/reset',
                method: 'DELETE',
                params
            })
        })
    })
})

export const { useGetMediaQuery, useGetSelectedMediaQuery, useResetMediaMutation } = mediaApi
