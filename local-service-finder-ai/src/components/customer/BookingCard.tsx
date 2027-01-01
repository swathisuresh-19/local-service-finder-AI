
import { CalendarDays, Clock, MapPin } from "lucide-react";

export interface Booking {
  id: string;
  service: string;
  provider: string;
  date: string;
  time: string;
  location: string;
  status: "Pending" | "Confirmed" | "Completed" | "Cancelled";
}

interface BookingCardProps {
  booking: Booking;
  onViewDetails?: (bookingId: string) => void;
}

function BookingCard({ booking, onViewDetails }: BookingCardProps) {
  const statusStyles: Record<Booking["status"], string> = {
    Pending: "bg-yellow-50 text-yellow-700",
    Confirmed: "bg-blue-50 text-blue-700",
    Completed: "bg-green-50 text-green-700",
    Cancelled: "bg-red-50 text-red-700",
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-bold text-dark">{booking.service}</h3>
          <p className="mt-1 text-sm text-gray-500">
            Provider: {booking.provider}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${
            statusStyles[booking.status]
          }`}
        >
          {booking.status}
        </span>
      </div>

      <div className="mt-5 space-y-3 text-sm text-gray-500">
        <p className="flex items-center gap-2">
          <CalendarDays size={17} className="text-primary" />
          {booking.date}
        </p>

        <p className="flex items-center gap-2">
          <Clock size={17} className="text-primary" />
          {booking.time}
        </p>

        <p className="flex items-center gap-2">
          <MapPin size={17} className="text-primary" />
          {booking.location}
        </p>
      </div>

      <button
        type="button"
        onClick={() => onViewDetails?.(booking.id)}
        className="mt-5 w-full rounded-xl border border-primary px-4 py-2.5 text-sm font-semibold text-primary transition hover:bg-primary hover:text-white"
      >
        View Booking Details
      </button>
    </div>
  );
}

export default BookingCard;
