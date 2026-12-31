
import { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import AIFeatures from "./components/AIFeatures";
import Professionals from "./components/Professionals";
import About from "./components/About";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminLogin from "./pages/AdminLogin";
import ServiceResults from "./pages/ServiceResults";
import ProviderProfile from "./pages/ProviderProfile";
import ImageDiagnosis from "./pages/ImageDiagnosis";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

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
        <Route path="/" element={<HomePage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        <Route path="/services" element={<ServiceResults />} />
        <Route path="/services/:category" element={<ServiceResults />} />

        <Route
          path="/providers/:id"
          element={<ProviderProfile />}
        />

        <Route
          path="/ai/image-diagnosis"
          element={<ImageDiagnosis />}
        />

        <Route path="/contact" element={<Contact />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
