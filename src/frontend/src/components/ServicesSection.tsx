import { Loader2 } from "lucide-react";
import type { Service } from "../backend";
import { useGetAllServices } from "../hooks/useQueries";

const STATIC_SERVICES = [
  {
    title: "Promotion Card",
    description:
      "Eye-catching promotional cards and flyers that boost your brand visibility and drive customer engagement.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M8 5V3m8 2V3" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <line x1="7" y1="15" x2="17" y2="15" />
      </svg>
    ),
  },
  {
    title: "Product Display",
    description:
      "Premium product showcase designs that attract customers and highlight your products beautifully.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8m-4-4v4" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: "Logo Design",
    description:
      "Memorable logos that perfectly capture your brand identity and leave a lasting impression.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    ),
  },
  {
    title: "Visiting Card",
    description:
      "Professional business cards that make a powerful first impression and reflect your brand perfectly.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
        <line x1="6" y1="15" x2="10" y2="15" />
      </svg>
    ),
  },
  {
    title: "Invitation Card",
    description:
      "Elegant invitation cards for weddings, events, and special occasions that leave a lasting impression.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="w-7 h-7"
        aria-hidden="true"
      >
        <rect x="2" y="4" width="20" height="16" rx="2" />
        <path d="M2 4l10 8L22 4" />
        <path d="M7 16h10" />
      </svg>
    ),
  },
];

function ServiceCard({
  title,
  description,
  iconEl,
}: { title: string; description: string; iconEl: React.ReactNode }) {
  return (
    <div
      className="card-hover card-hover-cyan rounded-2xl p-6 flex flex-col items-center text-center gap-4 fade-in-up"
      style={{ background: "#11151B" }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
        style={{
          background: "rgba(34,211,238,0.1)",
          border: "1px solid rgba(34,211,238,0.25)",
          color: "#22D3EE",
        }}
      >
        {iconEl}
      </div>
      <div>
        <h3
          className="font-bold text-base mb-2 gold-text"
          style={{ letterSpacing: "0.01em" }}
        >
          {title}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "#98A2B3" }}>
          {description}
        </p>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const { data: backendServices, isLoading } = useGetAllServices();

  const services: (Service & { icon?: React.ReactNode })[] =
    backendServices && backendServices.length > 0
      ? backendServices
      : STATIC_SERVICES.map(({ title, description }) => ({
          title,
          description,
          priceRange: "",
        }));

  return (
    <section
      id="services"
      className="section-bg section-glow-top py-24 md:py-32"
      data-ocid="services.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <div className="text-sm font-semibold tracking-widest uppercase mb-3 text-[#22D3EE]">
            What We Offer
          </div>
          <h2 className="section-heading gold-text mb-4">Our Services</h2>
          <p className="text-[#98A2B3] max-w-md mx-auto">
            Premium design solutions tailored for your needs
          </p>
        </div>

        {isLoading && (
          <div
            className="flex justify-center py-8"
            data-ocid="services.loading_state"
          >
            <Loader2 className="w-8 h-8 animate-spin text-[#22D3EE]" />
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 stagger-children">
          {services.map((svc, i) => (
            <ServiceCard
              key={svc.title}
              title={svc.title}
              description={svc.description}
              iconEl={STATIC_SERVICES[i]?.icon ?? STATIC_SERVICES[0].icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
