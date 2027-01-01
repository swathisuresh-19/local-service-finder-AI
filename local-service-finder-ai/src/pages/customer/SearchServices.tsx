import type React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles } from "lucide-react";

const categories = [
  "All Services",
  "Electrician",
  "Plumber",
  "Carpenter",
  "AC Repair",
  "Home Cleaning",
  "Mobile Repair",
  "Laptop Repair",
  "Vehicle Repair",
];

function SearchServices() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All Services");
  const navigate = useNavigate();

  const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const params = new URLSearchParams();
    if (search.trim()) params.set("search", search.trim());
    if (category !== "All Services") {
      params.set("category", category);
    }

    navigate(`/customer/results?${params.toString()}`);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div className="text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-primary">
          <Sparkles size={28} />
        </div>
        <h2 className="heading-font text-2xl font-extrabold text-dark sm:text-3xl">
          Find the Service You Need
        </h2>
        <p className="mt-2 text-sm text-gray-500">
          Search for local professionals using your service requirements.
        </p>
      </div>

      <form
        onSubmit={handleSearch}
        className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
      >
        <label className="mb-2 block text-sm font-semibold text-gray-700">
          Describe your requirement
        </label>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 px-4">
            <Search size={20} className="text-gray-400" />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Example: My AC is not cooling..."
              className="w-full py-3 text-sm outline-none"
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:opacity-90"
          >
            Search
          </button>
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-semibold text-gray-700">
            Select Service Category
          </label>

          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-primary"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>
      </form>

      <div>
        <h3 className="mb-4 font-bold text-dark">Popular Searches</h3>
        <div className="flex flex-wrap gap-2">
          {["AC not cooling", "Water leakage", "Fan repair", "Home cleaning"].map(
            (item) => (
              <button
                key={item}
                onClick={() => setSearch(item)}
                className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm text-gray-600 hover:border-primary hover:text-primary"
              >
                {item}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}

export default SearchServices;
