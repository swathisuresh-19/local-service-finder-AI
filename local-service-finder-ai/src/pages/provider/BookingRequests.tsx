
import { useMemo, useState } from "react";
import { Search, Filter } from "lucide-react";
import BookingRequestCard, {
  type BookingRequest
} from "../../components/provider/BookingRequestCard";

function BookingRequests() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const [bookings, setBookings] = useState<BookingRequest[]>([
    {
      id: "BK101", customerName: "Arun Kumar", service: "AC Repair",
      date: "02 Jan 2027", time: "10:00 AM", location: "Kanchipuram",
      description: "AC is not cooling properly.", status: "Pending",
    },
    {
      id: "BK102", customerName: "Priya S", service: "Electrical Repair",
      date: "03 Jan 2027", time: "02:00 PM", location: "Walajabad",
      description: "Power socket needs repair.", status: "Pending",
    },
    {
      id: "BK103", customerName: "Rahul M", service: "Plumbing",
      date: "04 Jan 2027", time: "11:30 AM", location: "Kanchipuram",
      description: "Kitchen tap leakage.", status: "Accepted",
    },
    {
      id: "BK104", customerName: "Divya R", service: "Carpentry",
      date: "05 Jan 2027", time: "04:00 PM", location: "Uthiramerur",
      description: "Door repair request.", status: "Rejected",
    },
  ]);

  const updateStatus = (id: string, status: "Accepted" | "Rejected") => {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, status } : b)
    );
  };

  const filteredBookings = useMemo(() => {
    return bookings.filter(booking => {
      const matchesSearch =
        booking.customerName.toLowerCase().includes(search.toLowerCase()) ||
        booking.service.toLowerCase().includes(search.toLowerCase()) ||
        booking.id.toLowerCase().includes(search.toLowerCase());

      const matchesFilter = filter === "All" || booking.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [bookings, search, filter]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark">Booking Requests</h1>
        <p className="mt-2 text-gray-500">Review customer requests and respond to them.</p>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3.5 text-gray-400" size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search customer, service or booking ID..."
            className="w-full rounded-xl border py-3 pl-10 pr-4 outline-none focus:border-primary"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={18} className="text-gray-500" />
          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
            className="rounded-xl border px-4 py-3 outline-none focus:border-primary"
          >
            <option>All</option>
            <option>Pending</option>
            <option>Accepted</option>
            <option>Rejected</option>
          </select>
        </div>
      </div>

      <p className="text-sm text-gray-500">
        Showing {filteredBookings.length} booking request(s)
      </p>

      <div className="space-y-4">
        {filteredBookings.map(booking => (
          <BookingRequestCard
            key={booking.id}
            booking={booking}
            onAccept={id => updateStatus(id, "Accepted")}
            onReject={id => updateStatus(id, "Rejected")}
          />
        ))}
      </div>

      {filteredBookings.length === 0 && (
        <div className="rounded-2xl border bg-white p-10 text-center text-gray-500">
          No booking requests found.
        </div>
      )}
    </div>
  );
}

export default BookingRequests;
