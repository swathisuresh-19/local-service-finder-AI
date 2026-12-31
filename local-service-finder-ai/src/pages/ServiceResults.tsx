
import { Link, useParams, useSearchParams } from "react-router-dom";

const providers = [
  {
    id: "provider-1",
    name: "Kumar Raj",
    service: "Home Service Professional",
    experience: "5 years experience",
    rating: "4.8",
    price: "₹300 onwards",
  },
  {
    id: "provider-2",
    name: "Arun Kumar",
    service: "Local Service Specialist",
    experience: "4 years experience",
    rating: "4.7",
    price: "₹250 onwards",
  },
  {
    id: "provider-3",
    name: "Suresh M",
    service: "Repair and Maintenance",
    experience: "6 years experience",
    rating: "4.9",
    price: "₹400 onwards",
  },
];

function ServiceResults() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();

  const searchText = searchParams.get("search") || "";
  const selectedCategory = category
    ? category.replaceAll("-", " ")
    : searchText || "All Services";

  return (
    <div className="min-h-screen bg-light px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="font-semibold text-primary">
          ← Back to Home
        </Link>

        <h1 className="heading-font mt-8 text-3xl font-extrabold capitalize text-dark">
          {selectedCategory} Professionals
        </h1>

        <p className="mt-3 text-gray-600">
          Explore available service professionals.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => (
            <div
              key={provider.id}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-xl font-bold text-primary">
                {provider.name.charAt(0)}
              </div>

              <h2 className="text-xl font-bold text-dark">
                {provider.name}
              </h2>

              <p className="mt-1 text-sm text-gray-600">
                {provider.service}
              </p>

              <div className="mt-4 space-y-2 text-sm text-gray-700">
                <p>⭐ Rating: {provider.rating}</p>
                <p>Experience: {provider.experience}</p>
                <p>Price: {provider.price}</p>
              </div>

              <Link
                to={`/providers/${provider.id}`}
                className="mt-6 block rounded-xl bg-primary px-4 py-3 text-center font-semibold text-white hover:opacity-90"
              >
                View Profile
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ServiceResults;
