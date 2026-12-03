"use client";

import { FormEvent, useMemo, useState } from "react";

import Stars from "@/components/ui/Stars";
import { useLocalStorage } from "@/lib/store";
import { formatDate } from "@/lib/utils";
import type { ApiReview } from "@/types/product";
import type { Review } from "@/types/review";

const EMPTY_REVIEWS: Review[] = [];
const EMPTY_VOTES: string[] = [];

interface ProductReviewsProps {
  productId: number;
  apiReviews: ApiReview[];
}

export default function ProductReviews({
  productId,
  apiReviews,
}: ProductReviewsProps) {
  const [added, setAdded] = useLocalStorage<Review[]>(
    `beauty-reviews-${productId}`,
    EMPTY_REVIEWS,
  );
  const [votes, setVotes] = useLocalStorage<string[]>(
    `beauty-votes-${productId}`,
    EMPTY_VOTES,
  );

  const [author, setAuthor] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);

  const reviews = useMemo<Review[]>(() => {
    const fromApi = apiReviews.map((review, index) => ({
      id: `api-${index}`,
      author: review.reviewerName,
      message: review.comment,
      rating: review.rating,
      date: review.date,
      helpful: 0,
    }));

    return [...added, ...fromApi];
  }, [added, apiReviews]);

  const average = reviews.length
    ? reviews.reduce((total, review) => total + review.rating, 0) /
      reviews.length
    : 0;

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((review) => review.rating === star).length;

    return {
      star,
      percent: reviews.length ? Math.round((count / reviews.length) * 100) : 0,
    };
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!author.trim() || !message.trim() || rating === 0) {
      return;
    }

    const newReview: Review = {
      id: crypto.randomUUID(),
      author: author.trim(),
      message: message.trim(),
      rating,
      date: new Date().toISOString(),
      helpful: 0,
    };

    setAdded((previous) => [newReview, ...previous]);

    setAuthor("");
    setMessage("");
    setRating(0);
  }

  function toggleVote(id: string) {
    setVotes((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id],
    );
  }

  return (
    <section className="space-y-8">
      <div className="grid gap-6 sm:grid-cols-[200px_1fr]">
        <div>
          <h2 className="text-xl font-bold">Comments ({reviews.length})</h2>

          <p className="mt-3 text-5xl font-bold">
            {average.toFixed(1)}
            <span className="text-lg font-normal text-muted"> /5</span>
          </p>

          <Stars rating={average} className="mt-2 text-xl" />
        </div>

        <div className="space-y-2">
          {distribution.map(({ star, percent }) => (
            <div key={star} className="flex items-center gap-3 text-sm">
              <span className="w-6 text-amber-500">{star}★</span>

              <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-amber-400"
                  style={{ width: `${percent}%` }}
                />
              </div>

              <span className="w-10 text-right text-muted">{percent}%</span>
            </div>
          ))}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 rounded-card border border-line bg-slate-50 p-5"
      >
        <h3 className="font-bold">Write a comment</h3>

        <input
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="Your name"
          required
          maxLength={60}
          className="w-full rounded-lg border border-line bg-white p-3 outline-none focus:border-brand"
        />

        <textarea
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Share your experience with this product..."
          required
          maxLength={500}
          className="min-h-28 w-full rounded-lg border border-line bg-white p-3 outline-none focus:border-brand"
        />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm">Your rating</span>

            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  aria-label={`Rate ${star} stars`}
                  aria-pressed={rating === star}
                  onClick={() => setRating(star)}
                  className={`text-3xl ${
                    star <= rating ? "text-amber-400" : "text-slate-300"
                  }`}
                >
                  ★
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={!author.trim() || !message.trim() || rating === 0}
            className="rounded-lg bg-brand px-6 py-3 font-semibold text-white hover:bg-brand-hover disabled:opacity-50"
          >
            Post Comment
          </button>
        </div>
      </form>

      {reviews.length === 0 && (
        <p className="text-muted">
          No reviews yet. Be the first to write one!
        </p>
      )}

      <div className="space-y-5">
        {reviews.map((review) => {
          const voted = votes.includes(review.id);

          return (
            <article
              key={review.id}
              className="flex gap-4 border-b border-line pb-5"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-soft font-bold text-brand">
                {review.author.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 text-sm">
                  <h3 className="font-bold">{review.author}</h3>
                  <span className="text-muted">{formatDate(review.date)}</span>
                </div>

                <Stars rating={review.rating} className="my-1" />

                <p className="break-words text-slate-700">{review.message}</p>

                <button
                  type="button"
                  aria-pressed={voted}
                  onClick={() => toggleVote(review.id)}
                  className={`mt-3 rounded-lg px-3 py-1 text-sm ${
                    voted
                      ? "bg-brand text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  👍 Helpful ({review.helpful + (voted ? 1 : 0)})
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}