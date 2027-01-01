import { useNavigate } from "react-router-dom";
import {
  CalendarCheck,
  Clock,
  CheckCircle,
  Search,
  ArrowRight,
} from "lucide-react";
import ServiceCard from "../../components/customer/ServiceCard";
import BookingCard from "../../components/customer/BookingCard";
import ProviderCard from "../../components/customer/ProviderCard";

const services = [
  {
    title: "Electrician",
    description: "Electrical repairs and installations.",
    icon: "electrician",
    category: "electrician",
  },
  {
    title: "Plumber",
    description: "Pipes, taps and water-related repairs.",
    icon: "plumber",
    category: "plumber",
  },
  {
    title: "AC Repair",
    description: "AC servicing and maintenance.",
    icon: "ac",
    category: "ac-repair",
  },
  {
    title: "Home Cleaning",
    description: "Professional home cleaning services.",
    icon: "cleaning",
    category: "home-cleaning",
  },
];

const bookings = [
  {
    id: "BK1001",
    service: "AC Repair",
    provider: "Arun Kumar",
    date: "10 January 2027",
    time: "10:00 AM",
    location: "Kanchipuram",
    status: "Confirmed" as const,
  },
  {
    id: "BK1002",
    service: "Plumbing",
    provider: "Ramesh",
    date: "12 January 2027",
    time: "02:00 PM",
    location: "Kanchipuram",
    status: "Pending" as const,
  },
];

const providers = [
  {
    id: "provider-1",
    name: "Arun Kumar",
    profession: "AC Technician",
    experience: "5 Years",
    rating: 4.8,
    distance: "2.5 km",
    price: "₹499",
    image: "https://i.pravatar.cc/150?img=12",
    trustScore: 94,
  },
  {
    id: "provider-2",
    name: "Ramesh Kumar",
    profession: "Professional Plumber",
    experience: "7 Years",
    rating: 4.7,
    distance: "3 km",
    price: "₹299",
    image: "https://i.pravatar.cc/150?img=13",
    trustScore: 91,
  },
];

function CustomerDashboard() {
  const navigate = useNavigate();

  const stats = [
    {
      title: "Total Bookings",
      value: "12",
      icon: CalendarCheck,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Pending Bookings",
      value: "02",
      icon: Clock,
      color: "bg-yellow-50 text-yellow-600",
    },
    {
      title: "Completed Services",
      value: "10",
      icon: CheckCircle,
      color: "bg-green-50 text-green-600",
    },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-3xl bg-gradient-to-r from-[#147D64] to-[#236D59] p-7 text-white sm:p-9">
        <p className="mb-2 text-sm text-white/80">
          Customer Dashboard
        </p>
        <h2 className="heading-font text-2xl font-extrabold sm:text-3xl">
          Find the right service, anytime!
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
          Discover trusted professionals near you and manage all your
          service bookings in one place.
        </p>

        <button
          type="button"
          onClick={() => navigate("/customer/search")}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-primary hover:bg-accent"
        >
          <Search size={18} />
          Find a Service
        </button>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-dark">
          Your Activity
        </h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.title}
                className="flex items-center gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
              >
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <h3 className="mt-1 text-2xl font-extrabold text-dark">
                    {stat.value}
                  </h3>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-dark">Popular Services</h2>
          <button
            onClick={() => navigate("/customer/search")}
            className="flex items-center gap-1 text-sm font-semibold text-primary"
          >
            View All <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.category} {...service} />
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-dark">Recent Bookings</h2>
          <button
            onClick={() => navigate("/customer/bookings")}
            className="text-sm font-semibold text-primary"
          >
            View All
          </button>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {bookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              onViewDetails={(id) =>
                navigate(`/customer/bookings/${id}`)
              }
            />
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-dark">
          Recommended Professionals
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          {providers.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      </section>
    </div>
  );
}

export default CustomerDashboard;
