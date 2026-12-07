import { createSlice, PayloadAction } from "@reduxjs/toolkit"
const initialState = { baseURL: "" as string }

export const baseUrlSlice = createSlice({
    name: 'baseurl',
    initialState,
    reducers: {
        setBaseURL: (state, action: PayloadAction<string>) => {
            state.baseURL = action.payload
        }
    }
})

export const { setBaseURL } = baseUrlSlice.actions
export default baseUrlSlice.reducer