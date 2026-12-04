import { configureStore } from '@reduxjs/toolkit'
import { setupListeners } from '@reduxjs/toolkit/query'
// import { mediaApi } from "@/api/mediaApi"
import baseUrlReducer from "@/features/baseQuery"
import devToolkitEnhancer from "redux-devtools-expo-dev-plugin"
// import lockReducer from "@/features/lockSlice"
// import filterReducer from "@/features/filterSlice"

export const store = configureStore({
  reducer: {
    baseurl: baseUrlReducer,
    // lock: lockReducer,
    // filter: filterReducer,
    // [mediaApi.reducerPath]: mediaApi.reducer
  },
  devTools: false,
  enhancers: getDefaultEnhancer => 
    getDefaultEnhancer().concat(devToolkitEnhancer())
//   middleware: getDefaultMiddleware =>
//     getDefaultMiddleware().concat(mediaApi.middleware)
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

setupListeners(store.dispatch)