
import { useParams, Link } from "react-router-dom";
import { CheckCircle, Clock, UserCheck, Wrench } from "lucide-react";

function BookingTracking() {
  const { id } = useParams();

  const steps = [
    {
      title: "Booking Placed",
      description: "Your service request has been submitted.",
      completed: true,
      icon: CheckCircle,
    },
    {
      title: "Professional Confirmed",
      description: "Your service professional has confirmed the booking.",
      completed: true,
      icon: UserCheck,
    },
    {
      title: "Service in Progress",
      description: "The professional will start the service.",
      completed: false,
      icon: Wrench,
    },
    {
      title: "Service Completed",
      description: "Your service will be marked as completed.",
      completed: false,
      icon: CheckCircle,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to={`/customer/bookings/${id}`}
          className="text-sm font-semibold text-primary"
        >
          ← Back to Booking Details
        </Link>

        <h2 className="mt-4 text-2xl font-extrabold text-dark">
          Booking Tracking
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Booking ID: {id}
        </p>
      </div>

      <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-8 rounded-xl bg-accent p-5">
          <div className="flex items-center gap-3 text-primary">
            <Clock size={23} />
            <div>
              <h3 className="font-bold">Booking Confirmed</h3>
              <p className="mt-1 text-xs text-gray-600">
                Your service request has been accepted.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-7">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div
                    className={`rounded-full p-3 ${
                      step.completed
                        ? "bg-green-100 text-green-600"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={21} />
                  </div>

                  {index !== steps.length - 1 && (
                    <div
                      className={`mt-2 h-9 w-0.5 ${
                        step.completed ? "bg-green-300" : "bg-gray-200"
                      }`}
                    />
                  )}
                </div>

                <div className="pt-2">
                  <h3
                    className={`font-bold ${
                      step.completed ? "text-dark" : "text-gray-400"
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 rounded-xl bg-yellow-50 p-4 text-sm text-yellow-800">
          This is a demonstration timeline. Real-time provider location
          and booking status updates will be connected later.
        </p>
      </div>
    </div>
  );
}

export default BookingTracking;
