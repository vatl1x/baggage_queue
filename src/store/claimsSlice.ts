import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { fetchRequests, getApiModeFromUrl } from "../api/claimsApi";
import type { Filter, RequestItem } from "../types";

type ClaimsState = {
  filter: Filter;
  items: RequestItem[];
  selectedId: string | null;
  loading: boolean;
  error: boolean;
  currentRequestId: string | null;
};

const initialState: ClaimsState = {
  filter: "all",
  items: [],
  selectedId: null,
  loading: false,
  error: false,
  currentRequestId: null,
};

export const loadClaims = createAsyncThunk(
  "claims/loadClaims",
  async (filter: Filter, { signal }) =>
    fetchRequests(filter, getApiModeFromUrl(), signal),
);

const claimsSlice = createSlice({
  name: "claims",
  initialState,
  reducers: {
    setFilter(state, action: PayloadAction<Filter>) {
      state.filter = action.payload;
    },
    selectClaim(state, action: PayloadAction<string>) {
      state.selectedId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadClaims.pending, (state, action) => {
        state.loading = true;
        state.error = false;
        state.currentRequestId = action.meta.requestId;
      })
      .addCase(loadClaims.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return;
        state.items = action.payload;
        state.loading = false;
        state.selectedId = action.payload.some(
          (item) => item.id === state.selectedId,
        )
          ? state.selectedId
          : null;
      })
      .addCase(loadClaims.rejected, (state, action) => {
        if (action.meta.aborted) return;
        if (action.meta.requestId !== state.currentRequestId) return;
        state.error = true;
        state.loading = false;
      });
  },
});

export const { setFilter, selectClaim } = claimsSlice.actions;
export default claimsSlice.reducer;
