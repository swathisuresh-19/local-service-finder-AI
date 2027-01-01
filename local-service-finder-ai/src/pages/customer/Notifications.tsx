
import { useState } from "react";
import { Bell, CalendarCheck, Star, Check } from "lucide-react";

const initialNotifications = [
  {
    id: 1,
    title: "Booking Confirmed",
    message: "Your AC Repair booking has been confirmed.",
    date: "Today",
    type: "booking",
    unread: true,
  },
  {
    id: 2,
    title: "Service Reminder",
    message: "Your plumbing service is scheduled for tomorrow.",
    date: "Yesterday",
    type: "reminder",
    unread: true,
  },
  {
    id: 3,
    title: "Share Your Feedback",
    message: "Please rate your recently completed service.",
    date: "2 days ago",
    type: "review",
    unread: false,
  },
];

function Notifications() {
  const [notifications, setNotifications] = useState(initialNotifications);

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({ ...item, unread: false }))
    );
  };

  const unreadCount = notifications.filter(
    (item) => item.unread
  ).length;

  const getIcon = (type: string) => {
    if (type === "booking") return CalendarCheck;
    if (type === "review") return Star;
    return Bell;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-extrabold text-dark">
            Notifications
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            Stay updated about your service activities.
          </p>
        </div>

        <button
          onClick={markAllRead}
          className="inline-flex items-center gap-2 rounded-xl border border-primary px-4 py-2.5 text-sm font-semibold text-primary hover:bg-accent"
        >
          <Check size={17} />
          Mark All as Read
        </button>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
        <p className="text-sm text-gray-500">
          Unread Notifications
        </p>
        <p className="mt-1 text-2xl font-extrabold text-dark">
          {unreadCount}
        </p>
      </div>

      <div className="space-y-3">
        {notifications.map((item) => {
          const Icon = getIcon(item.type);

          return (
            <div
              key={item.id}
              className={`flex gap-4 rounded-2xl border p-5 ${
                item.unread
                  ? "border-green-100 bg-green-50/50"
                  : "border-gray-100 bg-white"
              }`}
            >
              <div className="h-fit rounded-xl bg-accent p-3 text-primary">
                <Icon size={21} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-bold text-dark">{item.title}</h3>
                  <span className="text-xs text-gray-400">{item.date}</span>
                </div>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {item.message}
                </p>

                {item.unread && (
                  <span className="mt-3 inline-block rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                    New
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Notifications;
