
import { useState } from "react";
import { Clock, CalendarDays } from "lucide-react";
import AvailabilityToggle from "../../components/provider/AvailabilityToggle";

function Availability() {
  const [available, setAvailable] = useState(true);
  const [startTime, setStartTime] = useState("09:00");
  const [endTime, setEndTime] = useState("18:00");
  const [days, setDays] = useState([
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"
  ]);
  const [saved, setSaved] = useState(false);

  const allDays = [
    "Monday", "Tuesday", "Wednesday", "Thursday",
    "Friday", "Saturday", "Sunday"
  ];

  const toggleDay = (day: string) => {
    setDays(prev =>
      prev.includes(day)
        ? prev.filter(item => item !== day)
        : [...prev, day]
    );
    setSaved(false);
  };

  const saveAvailability = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-dark">Availability</h1>
        <p className="mt-2 text-gray-500">
          Manage your working status, days and hours.
        </p>
      </div>

      <div className="flex flex-col justify-between gap-4 rounded-2xl border bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-bold text-dark">Booking Availability</h2>
          <p className="mt-1 text-sm text-gray-500">
            Turn this off when you cannot accept new requests.
          </p>
          <p className={`mt-2 text-sm font-semibold ${available ? "text-green-700" : "text-red-600"}`}>
            {available ? "You are currently available" : "You are currently unavailable"}
          </p>
        </div>

        <AvailabilityToggle
          defaultAvailable={available}
          onAvailabilityChange={value => {
            setAvailable(value);
            setSaved(false);
          }}
        />
      </div>

      <form onSubmit={saveAvailability} className="space-y-6 rounded-2xl border bg-white p-6">
        <div>
          <h2 className="flex items-center gap-2 font-bold text-dark">
            <Clock size={20} /> Working Hours
          </h2>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm text-gray-600">Start Time</span>
              <input
                type="time"
                value={startTime}
                onChange={e => { setStartTime(e.target.value); setSaved(false); }}
                required
                className="w-full rounded-xl border px-4 py-3"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm text-gray-600">End Time</span>
              <input
                type="time"
                value={endTime}
                onChange={e => { setEndTime(e.target.value); setSaved(false); }}
                required
                className="w-full rounded-xl border px-4 py-3"
              />
            </label>
          </div>
        </div>

        <div>
          <h2 className="flex items-center gap-2 font-bold text-dark">
            <CalendarDays size={20} /> Working Days
          </h2>

          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {allDays.map(day => (
              <label key={day} className="flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm">
                <input
                  type="checkbox"
                  checked={days.includes(day)}
                  onChange={() => toggleDay(day)}
                  className="accent-green-700"
                />
                {day}
              </label>
            ))}
          </div>
        </div>

        {saved && (
          <p className="text-sm font-medium text-green-700">
            Availability settings saved in this demo session.
          </p>
        )}

        <button className="rounded-xl bg-primary px-6 py-3 font-semibold text-white hover:opacity-90">
          Save Availability
        </button>
      </form>
    </div>
  );
}

export default Availability;
