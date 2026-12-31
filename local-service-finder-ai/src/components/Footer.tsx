
import { Link } from "react-router-dom";
import { Sparkles, Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-dark px-6 pb-6 pt-14 text-white">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">

        {/* Brand */}
        <div>
          <Link to="/" className="flex items-center gap-2">
            <Sparkles size={25} className="text-green-300" />

            <span className="heading-font text-xl font-extrabold">
              NearNest AI
            </span>
          </Link>

          <p className="mt-5 max-w-xs text-sm leading-7 text-gray-300">
            An AI-powered platform designed to help customers
            discover and connect with local service professionals.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-bold">Quick Links</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
            <Link to="/" className="hover:text-green-300">Home</Link>

            <Link to="/#about" className="hover:text-green-300">
              About Us
            </Link>

            <Link to="/#services" className="hover:text-green-300">
              Services
            </Link>

            <Link to="/contact" className="hover:text-green-300">
              Contact Us
            </Link>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-lg font-bold">Explore</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-gray-300">
            <Link to="/#how-it-works" className="hover:text-green-300">
              How It Works
            </Link>

            <Link to="/#ai-features" className="hover:text-green-300">
              AI Features
            </Link>

            <Link to="/login" className="hover:text-green-300">
              Login
            </Link>

            <Link to="/register" className="hover:text-green-300">
              Register
            </Link>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-lg font-bold">Contact Information</h3>

          <div className="mt-5 flex flex-col gap-4 text-sm text-gray-300">
            <p className="flex items-center gap-3">
              <Mail size={17} />
              [Your Email Address]
            </p>

            <p className="flex items-center gap-3">
              <Phone size={17} />
              [Your Contact Number]
            </p>

            <p className="flex items-center gap-3">
              <MapPin size={17} />
              [Your Location]
            </p>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/20 pt-6 text-center">
        <p className="text-sm text-gray-300">
          © {new Date().getFullYear()} NearNest AI. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
