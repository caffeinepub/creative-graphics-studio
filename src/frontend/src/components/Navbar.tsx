import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const sectionIds = [
  "hero",
  "about",
  "services",
  "pricing",
  "portfolio",
  "contact",
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      let current = "hero";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07090C]/95 backdrop-blur-md border-b border-[#232A33]"
          : "bg-transparent"
      }`}
      data-ocid="navbar.panel"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-3 group"
            onClick={() => handleNavClick("#hero")}
            data-ocid="navbar.link"
          >
            <div
              className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0"
              style={{
                boxShadow: "0 0 16px rgba(214,181,109,0.4)",
                border: "2px solid rgba(214,181,109,0.5)",
              }}
            >
              <img
                src="/assets/img_20260402_024107_817-019d5f48-5cdf-741e-a214-579b532dc674.webp"
                alt="Creative Graphics Studio Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-white hidden sm:block">
                Creative Graphics
              </div>
              <div className="text-xs text-[#98A2B3] hidden sm:block">
                Studio
              </div>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const sectionId = link.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <button
                  key={link.href}
                  type="button"
                  className={`text-sm font-medium relative pb-1 transition-colors duration-200 ${
                    isActive ? "nav-active" : "text-[#98A2B3] hover:text-white"
                  }`}
                  onClick={() => handleNavClick(link.href)}
                  data-ocid={`navbar.${sectionId}.link`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* CTA */}
          <button
            type="button"
            className="hidden md:block btn-gold px-5 py-2.5 text-sm font-semibold"
            onClick={() => handleNavClick("#contact")}
            data-ocid="navbar.quote.button"
          >
            Get A Quote
          </button>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-[#98A2B3] hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
            data-ocid="navbar.menu.toggle"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          className="md:hidden bg-[#0B0F14]/98 backdrop-blur-md border-b border-[#232A33] px-4 pb-6 pt-4"
          data-ocid="navbar.mobile.panel"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                className="text-left text-[#F2F4F7] font-medium text-base py-1 hover:text-[#22D3EE] transition-colors"
                onClick={() => handleNavClick(link.href)}
                data-ocid={`navbar.${link.href.replace("#", "")}.link`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              className="btn-gold px-5 py-2.5 text-sm font-semibold mt-2 w-full"
              onClick={() => handleNavClick("#contact")}
              data-ocid="navbar.mobile.quote.button"
            >
              Get A Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
