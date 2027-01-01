
import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  ClipboardList,
} from "lucide-react";

const bookingData = [
  {
    id: "BK1001",
    service: "AC Repair",
    provider: "Arun Kumar",
    date: "10 January 2027",
    time: "10:00 AM",
    location: "Kanchipuram, Tamil Nadu",
    status: "Confirmed",
    amount: "₹499",
    description: "AC is not cooling properly.",
  },
  {
    id: "BK1002",
    service: "Plumbing",
    provider: "Ramesh",
    date: "12 January 2027",
    time: "02:00 PM",
    location: "Kanchipuram, Tamil Nadu",
    status: "Pending",
    amount: "₹299",
    description: "Water leakage in the kitchen tap.",
  },
];

function BookingDetails() {
  const { id } = useParams();

  const booking =
    bookingData.find((item) => item.id === id) || bookingData[0];

  const details = [
    {
      label: "Booking ID",
      value: booking.id,
      icon: ClipboardList,
    },
    {
      label: "Service",
      value: booking.service,
      icon: ClipboardList,
    },
    {
      label: "Professional",
      value: booking.provider,
      icon: User,
    },
    {
      label: "Date",
      value: booking.date,
      icon: CalendarDays,
    },
    {
      label: "Time",
      value: booking.time,
      icon: Clock,
    },
    {
      label: "Location",
      value: booking.location,
      icon: MapPin,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to="/customer/bookings"
          className="text-sm font-semibold text-primary"
        >
          ← Back to My Bookings
        </Link>
        <h2 className="mt-4 text-2xl font-extrabold text-dark">
          Booking Details
        </h2>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-5">
          <div>
            <p className="text-sm text-gray-500">Booking Reference</p>
            <h3 className="mt-1 text-xl font-extrabold text-dark">
              {booking.id}
            </h3>
          </div>

          <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-bold text-blue-700">
            {booking.status}
          </span>
        </div>

        <div className="grid gap-5 py-6 sm:grid-cols-2">
          {details.map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.label} className="flex gap-3">
                <div className="rounded-xl bg-accent p-3 text-primary">
                  <Icon size={19} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{item.label}</p>
                  <p className="mt-1 text-sm font-semibold text-dark">
                    {item.value}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="rounded-xl bg-gray-50 p-4">
          <p className="text-sm font-semibold text-dark">
            Service Description
          </p>
          <p className="mt-2 text-sm text-gray-600">
            {booking.description}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-sm text-gray-500">Estimated Amount</span>
          <span className="text-xl font-extrabold text-dark">
            {booking.amount}
          </span>
        </div>

        <Link
          to={`/customer/bookings/${booking.id}/tracking`}
          className="mt-6 block rounded-xl bg-primary px-5 py-3 text-center text-sm font-bold text-white hover:opacity-90"
        >
          Track Booking
        </Link>
      </div>
    </div>
  );
}

export default BookingDetails;
