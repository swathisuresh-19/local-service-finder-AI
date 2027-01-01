
import { NavLink, useNavigate } from "react-router-dom";
import {
  Sparkles,
  LayoutDashboard,
  CalendarDays,
  BriefcaseBusiness,
  Clock,
  Wallet,
  Star,
  User,
  Bell,
  LogOut,
  X,
  CalendarCheck,
} from "lucide-react";

interface ProviderSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigationItems = [
  {
    name: "Dashboard",
    path: "/provider/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Booking Requests",
    path: "/provider/booking-requests",
    icon: CalendarDays,
  },
  {
    name: "My Bookings",
    path: "/provider/bookings",
    icon: CalendarCheck,
  },
  {
    name: "My Services",
    path: "/provider/services",
    icon: BriefcaseBusiness,
  },
  {
    name: "Availability",
    path: "/provider/availability",
    icon: Clock,
  },
  {
    name: "Earnings",
    path: "/provider/earnings",
    icon: Wallet,
  },
  {
    name: "My Reviews",
    path: "/provider/reviews",
    icon: Star,
  },
  {
    name: "My Profile",
    path: "/provider/profile",
    icon: User,
  },
  {
    name: "Notifications",
    path: "/provider/notifications",
    icon: Bell,
  },
];

function ProviderSidebar({
  isOpen,
  onClose,
}: ProviderSidebarProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed left-0 top-0 z-50 flex h-screen w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b px-5">
          <div className="flex items-center gap-2">
            <div className="rounded-xl bg-primary p-2 text-white">
              <Sparkles size={21} />
            </div>

            <span className="heading-font text-lg font-extrabold text-dark">
              NearNest AI
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-gray-500 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-5 py-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">
            Provider Menu
          </p>

          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-accent text-primary"
                        : "text-gray-600 hover:bg-gray-50 hover:text-primary"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Logout */}
        <div className="mt-auto border-t p-5">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 hover:bg-red-50"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default ProviderSidebar;
