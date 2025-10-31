import { configureStore } from "@reduxjs/toolkit";
import publicReviewReducer from "./publicReviewSlice";

export const store = configureStore({
  reducer: {
    publicReview: publicReviewReducer,
  },
});
