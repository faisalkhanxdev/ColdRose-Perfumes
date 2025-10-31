// api/publicReviewSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchPublicReviews = createAsyncThunk(
  "publicReview/fetchPublicReviews",
  async () => {
    const res = await fetch("https://jsonplaceholder.typicode.com/comments?_limit=5");
    const data = await res.json();
    return data.map((item) => ({
      id: item.id,
      name: item.name,
      email: item.email,
      review: item.body,
      rating: Math.floor(Math.random() * 2) + 4, // random 4 or 5 stars
      date: new Date().toISOString().slice(0, 10),
    }));
  }
);

const publicReviewSlice = createSlice({
  name: "publicReview",
  initialState: {
    reviews: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPublicReviews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPublicReviews.fulfilled, (state, action) => {
        state.loading = false;
        state.reviews = action.payload;
      })
      .addCase(fetchPublicReviews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default publicReviewSlice.reducer;
