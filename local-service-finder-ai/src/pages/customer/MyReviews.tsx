import type React from "react";
import { useState } from "react";
import { Star, Send } from "lucide-react";

function MyReviews() {
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  const reviews = [
    {
      service: "AC Repair",
      provider: "Arun Kumar",
      rating: 5,
      comment: "Good service and professional behaviour.",
      date: "05 January 2027",
    },
    {
      service: "Plumbing",
      provider: "Ramesh",
      rating: 4,
      comment: "The repair was completed properly.",
      date: "02 January 2027",
    },
  ];

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!feedback.trim()) {
      setMessage("Please enter your feedback.");
      return;
    }

    setMessage("Your review was submitted in this demo.");
    setFeedback("");
    setRating(5);
  };

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl font-extrabold text-dark">My Reviews</h2>
        <p className="mt-2 text-sm text-gray-500">
          Share your experience with service professionals.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <h3 className="font-bold text-dark">Write a Review</h3>

        <p className="mt-4 text-sm font-semibold text-gray-600">
          Select your rating
        </p>

        <div className="mt-3 flex gap-2">
          {[1, 2, 3, 4, 5].map((value) => (
            <button
              type="button"
              key={value}
              onClick={() => setRating(value)}
              aria-label={`Rate ${value} stars`}
            >
              <Star
                size={29}
                className={
                  value <= rating
                    ? "fill-yellow-400 text-yellow-400"
                    : "text-gray-300"
                }
              />
            </button>
          ))}
        </div>

        <label className="mt-5 block text-sm font-semibold text-gray-600">
          Your Feedback
        </label>

        <textarea
          value={feedback}
          onChange={(event) => {
            setFeedback(event.target.value);
            setMessage("");
          }}
          rows={4}
          placeholder="Write about your service experience..."
          className="mt-2 w-full rounded-xl border border-gray-200 p-4 text-sm outline-none focus:border-primary"
        />

        {message && (
          <p className="mt-3 text-sm font-semibold text-primary">
            {message}
          </p>
        )}

        <button
          type="submit"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:opacity-90"
        >
          <Send size={17} />
          Submit Review
        </button>
      </form>

      <section>
        <h3 className="mb-4 text-lg font-bold text-dark">
          Previous Reviews
        </h3>

        <div className="space-y-4">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="font-bold text-dark">{review.service}</h4>
                  <p className="mt-1 text-sm text-gray-500">
                    Provider: {review.provider}
                  </p>
                </div>

                <span className="text-xs text-gray-400">{review.date}</span>
              </div>

              <div className="mt-3 flex gap-1">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>

              <p className="mt-3 text-sm text-gray-600">
                {review.comment}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default MyReviews;
