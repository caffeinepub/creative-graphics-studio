import { Check } from "lucide-react";

const plans = [
  {
    name: "Basic",
    price: "\u20b9499",
    priceSuffix: "\u2013\u20b9999",
    subtitle: "Perfect for individuals & startups",
    services: ["Logo Design", "Visiting Card", "Invitation Design"],
    features: [
      "2 Revisions",
      "HD File Delivery",
      "3-Day Delivery",
      "Email Support",
    ],
    cta: "Get Started",
    featured: false,
  },
  {
    name: "Standard",
    price: "\u20b91,499",
    priceSuffix: "\u2013\u20b92,499",
    subtitle: "Most popular for growing brands",
    services: ["Logo + Visiting Card", "Pamphlet Design", "Instagram Ads (3)"],
    features: [
      "5 Revisions",
      "Source Files Included",
      "5-Day Delivery",
      "Social Media Kit",
      "Priority Support",
    ],
    cta: "Get Started",
    featured: true,
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "\u20b93,499",
    priceSuffix: "+",
    subtitle: "Full brand identity solution",
    services: ["Full Brand Identity", "All Design Types", "Brand Guideline"],
    features: [
      "Unlimited Revisions",
      "All Source Files",
      "7-Day Delivery",
      "Priority Support",
      "Complete Brand Guide",
    ],
    cta: "Get Started",
    featured: false,
  },
];

export function PricingSection() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="pricing"
      className="section-bg section-glow-top py-24 md:py-32"
      data-ocid="pricing.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-16 fade-in-up">
          <div className="text-sm font-semibold tracking-widest uppercase mb-3 text-[#22D3EE]">
            Transparent Pricing
          </div>
          <h2 className="section-heading gold-text mb-4">Pricing Plans</h2>
          <p className="text-[#98A2B3] max-w-md mx-auto">
            Affordable packages for every need &mdash; no hidden fees
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start stagger-children">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-8 flex flex-col gap-6 fade-in-up transition-all duration-350 ${
                plan.featured ? "pricing-featured" : "card-hover"
              }`}
              style={!plan.featured ? { background: "#11151B" } : {}}
              data-ocid={`pricing.${plan.name.toLowerCase()}.card`}
            >
              {plan.badge && (
                <div
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-[#0B0F14]"
                  style={{
                    background: "linear-gradient(135deg, #22D3EE, #0AB5CE)",
                  }}
                >
                  {plan.badge}
                </div>
              )}

              <div>
                <div
                  className="text-sm font-semibold tracking-wider uppercase mb-1"
                  style={{ color: plan.featured ? "#22D3EE" : "#98A2B3" }}
                >
                  {plan.name}
                </div>
                <div className="flex items-end gap-1 mb-1">
                  <span
                    className="text-4xl font-black"
                    style={{ color: "#F2F4F7", letterSpacing: "-0.03em" }}
                  >
                    {plan.price}
                  </span>
                  <span className="text-[#98A2B3] text-sm mb-1.5">
                    {plan.priceSuffix}
                  </span>
                </div>
                <p className="text-xs text-[#98A2B3]">{plan.subtitle}</p>
              </div>

              <div
                className="rounded-xl p-4"
                style={{ background: "rgba(255,255,255,0.04)" }}
              >
                <div className="text-xs font-semibold text-[#98A2B3] uppercase tracking-wider mb-3">
                  Includes
                </div>
                {plan.services.map((svc) => (
                  <div
                    key={svc}
                    className="text-sm text-white mb-2 flex items-center gap-2"
                  >
                    <span className="gold-text font-bold text-base">✔</span>
                    {svc}
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5">
                {plan.features.map((feat) => (
                  <div key={feat} className="flex items-center gap-2.5">
                    <Check
                      size={15}
                      className="flex-shrink-0"
                      style={{ color: plan.featured ? "#22D3EE" : "#D6B56D" }}
                    />
                    <span className="text-sm text-[#F2F4F7]">{feat}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                className={`mt-auto w-full py-3 rounded-full text-sm font-bold transition-all duration-300 ${
                  plan.featured ? "btn-gold" : "btn-cyan"
                }`}
                onClick={scrollToContact}
                data-ocid={`pricing.${plan.name.toLowerCase()}.button`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
