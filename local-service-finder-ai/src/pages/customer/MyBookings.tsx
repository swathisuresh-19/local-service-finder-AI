
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookingCard from "../../components/customer/BookingCard";

const bookingData = [
  {
    id: "BK1001",
    service: "AC Repair",
    provider: "Arun Kumar",
    date: "10 January 2027",
    time: "10:00 AM",
    location: "Kanchipuram",
    status: "Confirmed" as const,
  },
  {
    id: "BK1002",
    service: "Plumbing",
    provider: "Ramesh",
    date: "12 January 2027",
    time: "02:00 PM",
    location: "Kanchipuram",
    status: "Pending" as const,
  },
  {
    id: "BK1003",
    service: "Electrician",
    provider: "Karthik",
    date: "05 January 2027",
    time: "11:00 AM",
    location: "Kanchipuram",
    status: "Completed" as const,
  },
  {
    id: "BK1004",
    service: "Home Cleaning",
    provider: "Suresh",
    date: "02 January 2027",
    time: "09:00 AM",
    location: "Kanchipuram",
    status: "Cancelled" as const,
  },
];

function MyBookings() {
  const [filter, setFilter] = useState("All");
  const navigate = useNavigate();

  const filters = ["All", "Pending", "Confirmed", "Completed", "Cancelled"];

  const filteredBookings =
    filter === "All"
      ? bookingData
      : bookingData.filter((booking) => booking.status === filter);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold text-dark">My Bookings</h2>
        <p className="mt-2 text-sm text-gray-500">
          View and manage your service booking history.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === item
                ? "bg-primary text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-primary hover:text-primary"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {filteredBookings.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onViewDetails={(id) =>
                navigate(`/customer/bookings/${id}`)
              }
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
          No bookings available in this category.
        </div>
      )}
    </div>
  );
}

export default MyBookings;
