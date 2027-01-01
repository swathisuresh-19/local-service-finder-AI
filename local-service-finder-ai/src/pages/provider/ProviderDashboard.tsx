
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  CalendarDays, Clock, CheckCircle, IndianRupee,
  ArrowRight, BriefcaseBusiness
} from "lucide-react";
import BookingRequestCard, {
  type BookingRequest
} from "../../components/provider/BookingRequestCard";
import AvailabilityToggle from "../../components/provider/AvailabilityToggle";

function ProviderDashboard() {
  const [availability, setAvailability] = useState(true);

  const [bookings, setBookings] = useState<BookingRequest[]>([
    {
      id: "BK101",
      customerName: "Arun Kumar",
      service: "AC Repair",
      date: "02 Jan 2027",
      time: "10:00 AM",
      location: "Kanchipuram",
      description: "AC is not cooling properly.",
      status: "Pending",
    },
    {
      id: "BK102",
      customerName: "Priya S",
      service: "Electrical Repair",
      date: "03 Jan 2027",
      time: "02:00 PM",
      location: "Kanchipuram",
      description: "Power socket needs repair.",
      status: "Pending",
    },
    {
      id: "BK103",
      customerName: "Rahul M",
      service: "Appliance Repair",
      date: "04 Jan 2027",
      time: "11:30 AM",
      location: "Walajabad",
      description: "Washing machine inspection.",
      status: "Accepted",
    },
  ]);

  const pending = bookings.filter(b => b.status === "Pending").length;
  const accepted = bookings.filter(b => b.status === "Accepted").length;

  const stats = [
    { title: "Total Requests", value: bookings.length, icon: CalendarDays },
    { title: "Pending Requests", value: pending, icon: Clock },
    { title: "Accepted Requests", value: accepted, icon: CheckCircle },
    { title: "Monthly Earnings", value: "₹12,500", icon: IndianRupee },
  ];

  const updateStatus = (id: string, status: "Accepted" | "Rejected") => {
    setBookings(prev =>
      prev.map(b => b.id === id ? { ...b, status } : b)
    );
  };

  return (
    <div className="space-y-8">
      <div>
        <p className="text-sm text-gray-500">Provider workspace</p>
        <h1 className="mt-1 text-3xl font-bold text-dark">
          Welcome Back!
        </h1>
        <p className="mt-2 text-gray-500">
          Manage your services and customer bookings.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-semibold text-dark">Your Availability</h2>
          <p className="mt-1 text-sm text-gray-500">
            Let customers know whether you are available.
          </p>
        </div>
        <AvailabilityToggle
          defaultAvailable={availability}
          onAvailabilityChange={setAvailability}
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(item => {
          const Icon = item.icon;
          return (
            <div key={item.title} className="rounded-2xl border bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">{item.title}</p>
                  <h3 className="mt-3 text-2xl font-bold text-dark">{item.value}</h3>
                </div>
                <div className="rounded-xl bg-green-50 p-3 text-primary">
                  <Icon size={24} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-dark">Recent Booking Requests</h2>
            <p className="mt-1 text-sm text-gray-500">Your latest customer requests.</p>
          </div>
          <Link to="/provider/booking-requests" className="flex items-center gap-2 text-sm font-semibold text-primary">
            View All <ArrowRight size={16} />
          </Link>
        </div>

        <div className="space-y-4">
          {bookings.map(booking => (
            <BookingRequestCard
              key={booking.id}
              booking={booking}
              onAccept={id => updateStatus(id, "Accepted")}
              onReject={id => updateStatus(id, "Rejected")}
            />
          ))}
        </div>

        {bookings.length === 0 && (
          <div className="rounded-xl border bg-white p-8 text-center">
            <BriefcaseBusiness className="mx-auto text-gray-400" size={32} />
            <p className="mt-3 font-semibold">No booking requests yet</p>
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-xl font-bold text-dark">Quick Actions</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link to="/provider/services" className="rounded-2xl border bg-white p-5 hover:border-primary">
            <h3 className="font-semibold">Manage My Services</h3>
            <p className="mt-2 text-sm text-gray-500">Add or update your services and prices.</p>
          </Link>
          <Link to="/provider/profile" className="rounded-2xl border bg-white p-5 hover:border-primary">
            <h3 className="font-semibold">Update My Profile</h3>
            <p className="mt-2 text-sm text-gray-500">Update your professional information.</p>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default ProviderDashboard;
