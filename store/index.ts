import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
import baseUrlReducer from "@/features/baseQuery"
import devToolkitEnhancer from "redux-devtools-expo-dev-plugin"
// import lockReducer from "@/features/lockSlice"

export const store = configureStore({
  reducer: {
    baseurl: baseUrlReducer,
    // lock: lockReducer,
  },
  devTools: false,
  enhancers: getDefaultEnhancer =>
    getDefaultEnhancer().concat(devToolkitEnhancer())
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

setupListeners(store.dispatch)