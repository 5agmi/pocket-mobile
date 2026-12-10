import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import * as SecureStore from "expo-secure-store";

interface InitialState {
  isEnable: boolean;
  isAvailable: { compatibility: boolean; enrolled: boolean };
}

const initialState: InitialState = {
  isEnable: false,
  isAvailable: { compatibility: false, enrolled: false },
};

const LOCK_ENABLED_KEY = "lockscreen";

export const setIsEnable = createAsyncThunk<boolean, void>(
  "lock/isEnable",
  async () => {
    try {
      const value = await SecureStore.getItemAsync(LOCK_ENABLED_KEY);
      return value === "true";
    } catch (error) {
      console.error("Error loading isEnable from SecureStore:", error);
      return false;
    }
  }
);

export const saveIsEnable = createAsyncThunk<boolean, boolean>(
  "lock/saveIsEnable",
  async (enabled) => {
    try {
      await SecureStore.setItemAsync(LOCK_ENABLED_KEY, String(enabled));
      return enabled;
    } catch (error) {
      console.error("Error saving isEnable to SecureStore:", error);
      return enabled;
    }
  }
);

const lockSlice = createSlice({
  name: "lock",
  initialState,
  reducers: {
    setIsEnableDirect: (state, action: PayloadAction<boolean>) => {
      state.isEnable = action.payload;
    },
    setIsAvailable: (
      state,
      action: PayloadAction<{ compatibility: boolean; enrolled: boolean }>
    ) => {
      state.isAvailable = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(setIsEnable.fulfilled, (state, action) => {
        state.isEnable = action.payload;
      })
      .addCase(setIsEnable.rejected, (state, action) => {
        console.error("Error fetching isEnable:", action.error.message);
        state.isEnable = false;
      })
      .addCase(saveIsEnable.fulfilled, (state, action) => {
        state.isEnable = action.payload;
      });
  },
});

export const { setIsEnableDirect, setIsAvailable } = lockSlice.actions;
export default lockSlice.reducer;