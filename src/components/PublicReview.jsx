import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchPublicReviews } from "../api/publicReviewSlice";

const Star = ({ filled }) => (
  <span className={`text-yellow-400 text-lg ${filled ? "" : "opacity-40"}`}>
    ★
  </span>
);

const PublicReview = () => {
  const dispatch = useDispatch();
  const { reviews, loading, error } = useSelector(
    (state) => state.publicReview
  );

  useEffect(() => {
    dispatch(fetchPublicReviews());
  }, [dispatch]);

  if (loading)
    return (
      <div className="text-center py-10 text-gray-500">Loading reviews...</div>
    );

  if (error)
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load reviews: {error}
      </div>
    );

  return (
    <section className="max-w-7xl mx-auto px-4 py-8 sm:px-6 sm:py-12">
      <h2 className="text-2xl sm:text-3xl font-semibold text-center mb-8 sm:mb-10">
        What People Are Saying
      </h2>
      <div className="grid gap-4 sm:gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {reviews.map((r) => {
          const nameWords = r.name.trim().split(/\s+/);
          const displayName = nameWords.slice(0, 2).join(" ");
          const initials = nameWords
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase();

          return (
            <div
              key={r.id}
              className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="flex items-center mb-4">
                <div className="w-11 h-11 rounded-full bg-rose-100 flex items-center justify-center font-semibold text-rose-700 mr-3 text-sm shrink-0">
                  {initials}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-800 text-sm truncate capitalize">
                    {displayName}
                  </h3>
                  <p className="text-xs text-gray-500 truncate lowercase">{r.email}</p>
                </div>
              </div>
              <div className="flex mb-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} filled={i < r.rating} />
                ))}
              </div>
              <p className="text-gray-600 text-sm line-clamp-3 italic leading-relaxed">
                "{r.review}"
              </p>
              <p className="text-xs text-gray-400 mt-4">{r.date}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PublicReview;