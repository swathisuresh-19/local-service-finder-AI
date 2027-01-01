import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

// Landing Page Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import AIFeatures from "./components/AIFeatures";
import Professionals from "./components/Professionals";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

// Existing Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import AdminLogin from "./pages/AdminLogin";
import MainServiceResults from "./pages/ServiceResults";
import MainProviderProfile from "./pages/ProviderProfile";
import ImageDiagnosis from "./pages/ImageDiagnosis";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

// Customer Layout
import CustomerLayout from "./layouts/CustomerLayout";

// Customer Pages
import CustomerDashboard from "./pages/customer/CustomerDashboard";
import CustomerProfile from "./pages/customer/CustomerProfile";
import SearchServices from "./pages/customer/SearchServices";
import CustomerServiceResults from "./pages/customer/ServiceResults";
import CustomerProviderProfile from "./pages/customer/ProviderProfile";
import MyBookings from "./pages/customer/MyBookings";
import BookingDetails from "./pages/customer/BookingDetails";
import BookingTracking from "./pages/customer/BookingTracking";
import MyReviews from "./pages/customer/MyReviews";
import Notifications from "./pages/customer/Notifications";

// Provider Layout
import ProviderLayout from "./layouts/ProviderLayout";

// Provider Pages
import ProviderDashboard from "./pages/provider/ProviderDashboard";
import ProviderProfile from "./pages/provider/ProviderProfile";
import ManageServices from "./pages/provider/ManageServices";
import BookingRequests from "./pages/provider/BookingRequests";
import ProviderBookings from "./pages/provider/ProviderBookings";
import Availability from "./pages/provider/Availability";
import Earnings from "./pages/provider/Earnings";
import ProviderReviews from "./pages/provider/ProviderReviews";


// Section Navigation
function ScrollToSection() {
  const location = useLocation();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (location.hash) {
        const sectionId = decodeURIComponent(
          location.hash.substring(1)
        );

        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      } else {
        window.scrollTo({
          top: 0,
          behavior: "auto",
        });
      }
    }, 150);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash]);

  return null;
}

// Landing Page
function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <AIFeatures />
        <About />
        <Professionals />
        <CTA />
      </main>

      <Footer />
    </>
  );
}

// Main App
function App() {
  return (
    <BrowserRouter>
      <ScrollToSection />

      <Routes>
        {/* Landing Page */}
        <Route path="/" element={<HomePage />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Existing Service Pages */}
        <Route
          path="/services"
          element={<MainServiceResults />}
        />

        <Route
          path="/services/:category"
          element={<MainServiceResults />}
        />

        <Route
          path="/providers/:id"
          element={<MainProviderProfile />}
        />

        {/* AI Image Diagnosis */}
        <Route
          path="/ai/image-diagnosis"
          element={<ImageDiagnosis />}
        />

        {/* Contact */}
        <Route path="/contact" element={<Contact />} />

        {/* Customer Dashboard */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route
            index
            element={<CustomerDashboard />}
          />

          <Route
            path="dashboard"
            element={<CustomerDashboard />}
          />

          <Route
            path="profile"
            element={<CustomerProfile />}
          />

          <Route
            path="search"
            element={<SearchServices />}
          />

          <Route
            path="results"
            element={<CustomerServiceResults />}
          />

          <Route
            path="providers/:id"
            element={<CustomerProviderProfile />}
          />

          <Route
            path="bookings"
            element={<MyBookings />}
          />

          <Route
            path="bookings/:id"
            element={<BookingDetails />}
          />

          <Route
            path="bookings/:id/tracking"
            element={<BookingTracking />}
          />

          <Route
            path="reviews"
            element={<MyReviews />}
          />

          <Route
            path="notifications"
            element={<Notifications />}
          />
        </Route>

          
<Route path="/provider" element={<ProviderLayout />}>
  <Route index element={<ProviderDashboard />} />
  <Route path="dashboard" element={<ProviderDashboard />} />
  <Route path="profile" element={<ProviderProfile />} />
  <Route path="services" element={<ManageServices />} />
  <Route path="booking-requests" element={<BookingRequests />} />
  <Route path="bookings" element={<ProviderBookings />} />
  <Route path="availability" element={<Availability />} />
  <Route path="earnings" element={<Earnings />} />
  <Route path="reviews" element={<ProviderReviews />} />
</Route>


        {/* 404 Page - Always Keep Last */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
