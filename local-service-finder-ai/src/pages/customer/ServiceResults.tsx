
import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import ProviderCard from "../../components/customer/ProviderCard";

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
    profession: "Plumber",
    experience: "7 Years",
    rating: 4.7,
    distance: "3 km",
    price: "₹299",
    image: "https://i.pravatar.cc/150?img=13",
    trustScore: 91,
  },
  {
    id: "provider-3",
    name: "Karthik",
    profession: "Electrician",
    experience: "4 Years",
    rating: 4.6,
    distance: "4 km",
    price: "₹350",
    image: "https://i.pravatar.cc/150?img=14",
    trustScore: 89,
  },
];

function ServiceResults() {
  const [searchParams] = useSearchParams();
  const search = searchParams.get("search") || "";
  const category = searchParams.get("category") || "";

  const filteredProviders = useMemo(() => {
    const query = `${search} ${category}`.toLowerCase().trim();

    if (!query) return providers;

    const words = query.split(/\s+/).filter(Boolean);

    const matches = providers.filter((provider) => {
      const content =
        `${provider.name} ${provider.profession}`.toLowerCase();

      return words.some((word) => content.includes(word));
    });

    return matches.length ? matches : providers;
  }, [search, category]);

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/customer/search"
          className="text-sm font-semibold text-primary"
        >
          ← Back to Search
        </Link>

        <h2 className="mt-4 text-2xl font-extrabold text-dark">
          Service Professionals
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Results for: {search || category || "All Services"}
        </p>
      </div>

      <div className="flex items-center gap-2 rounded-xl bg-accent p-4 text-sm text-primary">
        <Search size={18} />
        {filteredProviders.length} sample professionals displayed.
      </div>

      {filteredProviders.length > 0 ? (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProviders.map((provider) => (
            <ProviderCard key={provider.id} provider={provider} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
          No professionals found.
        </div>
      )}
    </div>
  );
}

export default ServiceResults;
