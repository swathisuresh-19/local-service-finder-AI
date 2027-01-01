
import { useState } from "react";
import { Power, CheckCircle, XCircle } from "lucide-react";

interface AvailabilityToggleProps {
  defaultAvailable?: boolean;
  onAvailabilityChange?: (available: boolean) => void;
}

function AvailabilityToggle({
  defaultAvailable = true,
  onAvailabilityChange,
}: AvailabilityToggleProps) {
  const [isAvailable, setIsAvailable] = useState(defaultAvailable);

  const handleToggle = () => {
    const newStatus = !isAvailable;

    setIsAvailable(newStatus);
    onAvailabilityChange?.(newStatus);
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-dark">
            Availability Status
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Control whether customers can send you booking requests.
          </p>
        </div>

        <div
          className={`flex items-center gap-2 rounded-full px-3 py-2 text-sm font-bold ${
            isAvailable
              ? "bg-green-50 text-green-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {isAvailable ? (
            <CheckCircle size={17} />
          ) : (
            <XCircle size={17} />
          )}

          {isAvailable ? "Online" : "Offline"}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
        <div>
          <p className="text-sm font-semibold text-dark">
            {isAvailable ? "You are available" : "You are unavailable"}
          </p>

          <p className="mt-1 text-xs leading-5 text-gray-500">
            {isAvailable
              ? "Customers can send you new booking requests."
              : "You will not accept new booking requests."}
          </p>
        </div>

        <button
          type="button"
          onClick={handleToggle}
          role="switch"
          aria-checked={isAvailable}
          aria-label="Toggle provider availability"
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-white transition ${
            isAvailable
              ? "bg-primary hover:bg-dark"
              : "bg-gray-400 hover:bg-gray-500"
          }`}
        >
          <Power size={21} />
        </button>
      </div>

      <p className="mt-3 text-xs text-gray-400">
        You can change your availability whenever you need.
      </p>
    </div>
  );
}

export default AvailabilityToggle;
