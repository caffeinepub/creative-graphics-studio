function WhatsAppIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

const footerLinks = [
  { label: "Services", href: "#services" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer
      className="pt-16 pb-8"
      style={{
        background: "#070A0E",
        borderTop: "1px solid #232A33",
      }}
      data-ocid="footer.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-[#07090C] flex-shrink-0"
                style={{
                  background: "linear-gradient(135deg, #D6B56D, #E3C37C)",
                  boxShadow: "0 0 16px rgba(214,181,109,0.3)",
                }}
              >
                KG
              </div>
              <div>
                <div className="text-sm font-bold text-white">
                  Creative Graphics Studio
                </div>
                <div className="text-xs text-[#98A2B3]">
                  Premium Design Services
                </div>
              </div>
            </div>
            <p className="text-sm text-[#98A2B3] leading-relaxed max-w-xs">
              Turning your ideas into premium visual designs that elevate your
              brand and captivate your audience.
            </p>
          </div>

          {/* Links */}
          <div>
            <div className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Quick Links
            </div>
            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <button
                  key={link.href}
                  type="button"
                  className="text-sm text-[#98A2B3] hover:text-[#D6B56D] transition-colors text-left"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`footer.${link.href.replace("#", "")}.link`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>

          {/* Social */}
          <div>
            <div className="text-sm font-semibold text-white uppercase tracking-wider mb-5">
              Social Media
            </div>
            <div className="flex gap-3 mb-4">
              <a
                href="https://wa.me/917425949122"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-250 hover:scale-110"
                style={{
                  background: "rgba(34,211,238,0.1)",
                  border: "1px solid rgba(34,211,238,0.25)",
                  color: "#22D3EE",
                }}
                aria-label="WhatsApp"
                data-ocid="footer.whatsapp.link"
              >
                <WhatsAppIcon />
              </a>
              <a
                href="https://instagram.com/creativegraphics.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-250 hover:scale-110"
                style={{
                  background: "rgba(214,181,109,0.1)",
                  border: "1px solid rgba(214,181,109,0.25)",
                  color: "#D6B56D",
                }}
                aria-label="Instagram"
                data-ocid="footer.instagram.link"
              >
                <InstagramIcon />
              </a>
            </div>
            <p className="text-xs text-[#98A2B3]">
              Reach us on WhatsApp for quick quotes and project discussions.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid #1A2030" }}
        >
          <p className="text-xs text-[#98A2B3]">
            &copy; {new Date().getFullYear()} Creative Graphics Studio. All
            Rights Reserved.
          </p>
          <p className="text-xs text-[#98A2B3]">
            Crafted with <span style={{ color: "#D6B56D" }}>❤️</span> by Kishan
          </p>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-[#98A2B3] hover:text-[#22D3EE] transition-colors"
          >
            Built with caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
