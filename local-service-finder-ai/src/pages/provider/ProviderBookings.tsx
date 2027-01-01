
import { useMemo, useState } from "react";
import { CalendarDays, Search } from "lucide-react";

interface Booking {
  id: string;
  customer: string;
  service: string;
  date: string;
  time: string;
  location: string;
  amount: number;
  status: "Accepted" | "Rejected" | "Completed";
}

function ProviderBookings() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [bookings] = useState<Booking[]>([
    {
      id: "BK201",
      customer: "Arun Kumar",
      service: "AC Repair",
      date: "02 Jan 2027",
      time: "10:00 AM",
      location: "Kanchipuram",
      amount: 800,
      status: "Accepted",
    },
    {
      id: "BK202",
      customer: "Priya S",
      service: "Electrical Repair",
      date: "28 Dec 2026",
      time: "02:00 PM",
      location: "Walajabad",
      amount: 500,
      status: "Completed",
    },
    {
      id: "BK203",
      customer: "Rahul M",
      service: "Plumbing",
      date: "25 Dec 2026",
      time: "11:30 AM",
      location: "Kanchipuram",
      amount: 600,
      status: "Rejected",
    },
  ]);

  const filtered = useMemo(() => bookings.filter(booking => {
    const matchesSearch =
      booking.customer.toLowerCase().includes(search.toLowerCase()) ||
      booking.service.toLowerCase().includes(search.toLowerCase()) ||
      booking.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus = filter === "All" || booking.status === filter;
    return matchesSearch && matchesStatus;
  }), [bookings, search, filter]);

  const statusStyle = (status: Booking["status"]) => {
    if (status === "Accepted") return "bg-blue-50 text-blue-700";
    if (status === "Completed") return "bg-green-50 text-green-700";
    return "bg-red-50 text-red-700";
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark">My Bookings</h1>
        <p className="mt-2 text-gray-500">View and track your booking history.</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by customer, service or ID..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-primary"
          />
        </div>

        <select
          value={filter}
          onChange={e => setFilter(e.target.value)}
          className="rounded-xl border px-4 py-3 outline-none focus:border-primary"
        >
          <option>All</option>
          <option>Accepted</option>
          <option>Rejected</option>
          <option>Completed</option>
        </select>
      </div>

      <div className="space-y-4">
        {filtered.map(booking => (
          <div key={booking.id} className="rounded-2xl border bg-white p-5 shadow-sm">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
              <div>
                <p className="text-sm text-gray-500">{booking.id}</p>
                <h2 className="mt-1 text-lg font-bold text-dark">{booking.service}</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Customer: {booking.customer}
                </p>
              </div>

              <span className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${statusStyle(booking.status)}`}>
                {booking.status}
              </span>
            </div>

            <div className="mt-4 grid gap-3 text-sm text-gray-600 sm:grid-cols-3">
              <p className="flex items-center gap-2">
                <CalendarDays size={17} /> {booking.date}, {booking.time}
              </p>
              <p>Location: {booking.location}</p>
              <p className="font-semibold text-primary">Amount: ₹{booking.amount}</p>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="rounded-xl border bg-white p-8 text-center text-gray-500">
            No bookings found.
          </div>
        )}
      </div>
    </div>
  );
}

export default ProviderBookings;
