
import { useMemo, useState } from "react";
import { Star, MessageSquareText, Search } from "lucide-react";

interface Review {
  id: number;
  customer: string;
  service: string;
  rating: number;
  comment: string;
  date: string;
}

function ProviderReviews() {
  const [search, setSearch] = useState("");
  const [ratingFilter, setRatingFilter] = useState("All");

  const reviews: Review[] = [
    {
      id: 1,
      customer: "Priya S",
      service: "Electrical Repair",
      rating: 5,
      comment: "Excellent service. The work was completed on time.",
      date: "28 Dec 2026",
    },
    {
      id: 2,
      customer: "Arun Kumar",
      service: "Fan Installation",
      rating: 4,
      comment: "Good work and professional behaviour.",
      date: "25 Dec 2026",
    },
    {
      id: 3,
      customer: "Divya R",
      service: "Wiring Service",
      rating: 3,
      comment: "Service was good, but took more time than expected.",
      date: "20 Dec 2026",
    },
    {
      id: 4,
      customer: "Rahul M",
      service: "Electrical Repair",
      rating: 5,
      comment: "Very helpful and friendly. Highly recommended.",
      date: "15 Dec 2026",
    },
  ];

  const averageRating =
    reviews.reduce((total, review) => total + review.rating, 0) /
    (reviews.length || 1);

  const filteredReviews = useMemo(() => {
    return reviews.filter(review => {
      const matchesSearch =
        review.customer.toLowerCase().includes(search.toLowerCase()) ||
        review.service.toLowerCase().includes(search.toLowerCase()) ||
        review.comment.toLowerCase().includes(search.toLowerCase());

      const matchesRating =
        ratingFilter === "All" || review.rating === Number(ratingFilter);

      return matchesSearch && matchesRating;
    });
  }, [search, ratingFilter]);

  return (
    <div className="space-y-7">
      <div>
        <h1 className="text-3xl font-bold text-dark">Customer Reviews</h1>
        <p className="mt-2 text-gray-500">
          View customer feedback about your services.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-gray-500">Average Rating</p>
          <div className="mt-3 flex items-center gap-3">
            <h2 className="text-4xl font-bold text-dark">
              {averageRating.toFixed(1)}
            </h2>
            <div>
              <div className="flex text-yellow-500">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={18}
                    fill={index < Math.round(averageRating) ? "currentColor" : "none"}
                  />
                ))}
              </div>
              <p className="mt-1 text-xs text-gray-500">
                Based on {reviews.length} sample reviews
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border bg-white p-6">
          <p className="text-sm text-gray-500">Total Reviews</p>
          <div className="mt-3 flex items-center gap-3">
            <MessageSquareText size={30} className="text-primary" />
            <h2 className="text-4xl font-bold text-dark">{reviews.length}</h2>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-3.5 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search customer or review..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-primary"
          />
        </div>

        <select
          value={ratingFilter}
          onChange={e => setRatingFilter(e.target.value)}
          className="rounded-xl border px-4 py-3 outline-none focus:border-primary"
        >
          <option value="All">All Ratings</option>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>
      </div>

      <div className="space-y-4">
        {filteredReviews.map(review => (
          <div key={review.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row">
              <div>
                <h3 className="font-bold text-dark">{review.customer}</h3>
                <p className="mt-1 text-sm text-gray-500">{review.service}</p>
              </div>

              <div className="text-sm text-gray-500">{review.date}</div>
            </div>

            <div className="mt-3 flex items-center gap-1 text-yellow-500">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill={index < review.rating ? "currentColor" : "none"}
                />
              ))}
              <span className="ml-2 text-sm font-semibold text-gray-700">
                {review.rating}/5
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              {review.comment}
            </p>
          </div>
        ))}

        {filteredReviews.length === 0 && (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
            No reviews found.
          </div>
        )}
      </div>
    </div>
  );
}

export default ProviderReviews;
