import { Toaster } from "@/components/ui/sonner";
import { useEffect } from "react";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { PortfolioSection } from "./components/PortfolioSection";
import { PricingSection } from "./components/PricingSection";
import { ServicesSection } from "./components/ServicesSection";
import { useScrollAnimation } from "./hooks/useScrollAnimation";

export default function App() {
  useScrollAnimation();

  useEffect(() => {
    const timer = setTimeout(() => {
      const elements = document.querySelectorAll(".fade-in-up:not(.visible)");
      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            }
          }
        },
        { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
      );
      for (const el of elements) {
        observer.observe(el);
      }
      return () => observer.disconnect();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{
        backgroundColor: "#07090C",
        color: "#F2F4F7",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <PricingSection />
        <PortfolioSection />
        <ContactSection />
      </main>

      <Footer />

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#11151B",
            border: "1px solid #232A33",
            color: "#F2F4F7",
          },
        }}
      />
    </div>
  );
}
