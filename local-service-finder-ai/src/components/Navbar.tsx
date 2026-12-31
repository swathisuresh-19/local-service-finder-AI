
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu, X, Sparkles } from "lucide-react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const closeMenu = () => setMenuOpen(false);

  const goToSection = (sectionId: string) => {
    closeMenu();
    navigate(`/#${sectionId}`);
  };

  return (
    <nav className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
          <div className="rounded-xl bg-primary p-2 text-white">
            <Sparkles size={22} />
          </div>

          <span className="heading-font text-xl font-extrabold text-dark">
            NearNest AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 md:flex">
          <Link to="/" className="text-gray-700 hover:text-primary">
            Home
          </Link>

          <button
            type="button"
            onClick={() => goToSection("services")}
            className="text-gray-700 hover:text-primary"
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => goToSection("how-it-works")}
            className="text-gray-700 hover:text-primary"
          >
            How It Works
          </button>

          <button
            type="button"
            onClick={() => goToSection("ai-features")}
            className="text-gray-700 hover:text-primary"
          >
            AI Features
          </button>

          <button
            type="button"
            onClick={() => goToSection("about")}
            className="text-gray-700 hover:text-primary"
          >
            About
          </button>
        </div>

        {/* Desktop Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            to="/login"
            className="rounded-lg px-5 py-2 font-semibold text-primary hover:bg-accent"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="rounded-lg bg-primary px-5 py-2 font-semibold text-white hover:opacity-90"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="text-dark md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="flex flex-col gap-4 border-t bg-white px-6 py-5 md:hidden">

          <Link to="/" onClick={closeMenu}>Home</Link>

          <button
            type="button"
            onClick={() => goToSection("services")}
            className="text-left"
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => goToSection("how-it-works")}
            className="text-left"
          >
            How It Works
          </button>

          <button
            type="button"
            onClick={() => goToSection("ai-features")}
            className="text-left"
          >
            AI Features
          </button>

          <button
            type="button"
            onClick={() => goToSection("about")}
            className="text-left"
          >
            About
          </button>

          <Link to="/login" onClick={closeMenu}>Login</Link>
          <Link to="/register" onClick={closeMenu}>Get Started</Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
