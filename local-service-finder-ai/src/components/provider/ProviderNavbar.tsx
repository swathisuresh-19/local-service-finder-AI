
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Search,
  Bell,
  User,
  ChevronDown,
} from "lucide-react";

interface ProviderNavbarProps {
  onMenuClick: () => void;
}

function ProviderNavbar({ onMenuClick }: ProviderNavbarProps) {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    navigate(
      `/provider/bookings?search=${encodeURIComponent(search.trim())}`
    );
  };

  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-3 border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">
      {/* Mobile Menu */}
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open sidebar"
        className="rounded-lg p-2 text-dark hover:bg-gray-100 lg:hidden"
      >
        <Menu size={23} />
      </button>

      {/* Welcome */}
      <div className="hidden sm:block">
        <h1 className="heading-font text-lg font-bold text-dark">
          Provider Dashboard
        </h1>
        <p className="text-xs text-gray-500">
          Manage your services and bookings.
        </p>
      </div>

      {/* Search */}
      <form
        onSubmit={handleSearch}
        className="ml-auto flex max-w-xs flex-1 items-center gap-2 rounded-xl border border-gray-200 px-3 py-2 focus-within:border-primary"
      >
        <Search size={18} className="shrink-0 text-gray-400" />

        <input
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search bookings..."
          aria-label="Search bookings"
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
        />
      </form>

      {/* Notifications */}
      <button
        type="button"
        onClick={() => navigate("/provider/notifications")}
        aria-label="Notifications"
        className="relative rounded-xl p-2.5 text-gray-500 transition hover:bg-accent hover:text-primary"
      >
        <Bell size={21} />
      </button>

      {/* Profile Menu */}
      <div className="relative">
        <button
          type="button"
          onClick={() => setProfileOpen(!profileOpen)}
          aria-expanded={profileOpen}
          className="flex items-center gap-2 rounded-xl p-2 transition hover:bg-gray-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-primary">
            <User size={19} />
          </div>

          <span className="hidden text-sm font-semibold text-dark md:block">
            Provider
          </span>

          <ChevronDown size={16} className="hidden text-gray-400 md:block" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-14 w-48 rounded-xl border border-gray-100 bg-white p-2 shadow-xl">
            <button
              type="button"
              onClick={() => {
                setProfileOpen(false);
                navigate("/provider/profile");
              }}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
            >
              My Profile
            </button>

            <button
              type="button"
              onClick={() => {
                setProfileOpen(false);
                navigate("/provider/availability");
              }}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm text-gray-700 hover:bg-gray-50"
            >
              Manage Availability
            </button>
          </div>
        )}
      </div>
    </header>
  );
}

export default ProviderNavbar;
