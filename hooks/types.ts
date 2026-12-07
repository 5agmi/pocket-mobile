import { DataType } from "@/types/core"

export type FeedResponse = {
    data: DataType[]
    hasMore: boolean
}

export interface Request<P, R> {
    (params: P, skip?: boolean): Promise<R | string | undefined>
}

export interface RequestById<P, R> {
    (id: number, params: P, skip?: boolean): Promise<R | string | undefined>
}