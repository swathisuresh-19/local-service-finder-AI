
import {
  CalendarDays,
  Clock,
  MapPin,
  User,
  Check,
  X,
} from "lucide-react";

export interface BookingRequest {
  id: string;
  customerName: string;
  service: string;
  date: string;
  time: string;
  location: string;
  description: string;
  status: "Pending" | "Accepted" | "Rejected";
}

interface BookingRequestCardProps {
  booking: BookingRequest;
  onAccept: (id: string) => void;
  onReject: (id: string) => void;
}

function BookingRequestCard({
  booking,
  onAccept,
  onReject,
}: BookingRequestCardProps) {
  const isPending = booking.status === "Pending";

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md">

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
            Booking ID: {booking.id}
          </p>

          <h3 className="mt-1 text-lg font-bold text-dark">
            {booking.service}
          </h3>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            booking.status === "Pending"
              ? "bg-yellow-50 text-yellow-700"
              : booking.status === "Accepted"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-600"
          }`}
        >
          {booking.status}
        </span>
      </div>

      {/* Customer */}
      <div className="mt-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-primary">
          <User size={20} />
        </div>

        <div>
          <p className="text-sm font-bold text-dark">
            {booking.customerName}
          </p>
          <p className="text-xs text-gray-500">Customer</p>
        </div>
      </div>

      {/* Booking Details */}
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <CalendarDays size={17} className="text-primary" />
          {booking.date}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock size={17} className="text-primary" />
          {booking.time}
        </div>

        <div className="flex items-center gap-2 text-sm text-gray-600 sm:col-span-2">
          <MapPin size={17} className="shrink-0 text-primary" />
          {booking.location}
        </div>
      </div>

      {/* Description */}
      <div className="mt-4 rounded-xl bg-gray-50 p-3">
        <p className="text-xs font-semibold text-gray-500">
          Customer Requirement
        </p>

        <p className="mt-1 text-sm leading-6 text-gray-700">
          {booking.description}
        </p>
      </div>

      {/* Actions */}
      {isPending && (
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={() => onAccept(booking.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-3 py-3 text-sm font-bold text-white transition hover:bg-dark"
          >
            <Check size={17} />
            Accept
          </button>

          <button
            type="button"
            onClick={() => onReject(booking.id)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 px-3 py-3 text-sm font-bold text-red-600 transition hover:bg-red-50"
          >
            <X size={17} />
            Reject
          </button>
        </div>
      )}

      {!isPending && (
        <p className="mt-4 text-center text-xs text-gray-400">
          This booking request has already been processed.
        </p>
      )}
    </div>
  );
}

export default BookingRequestCard;
