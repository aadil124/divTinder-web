import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
  name: "feed",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {
    addFeedData: (state, action) => {
      state.data = action.payload;
    },
    removeFeedData: (state) => {
      state.data = [];
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { addFeedData, removeFeedData, setLoading, setError } =
  feedSlice.actions;
export default feedSlice.reducer;
