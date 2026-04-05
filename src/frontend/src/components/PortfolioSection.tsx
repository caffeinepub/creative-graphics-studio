import { useState } from "react";
import type { PortfolioItem } from "../backend";
import { useGetAllPortfolioItems } from "../hooks/useQueries";

const CATEGORIES = [
  "All",
  "Promotion Card",
  "Product Display",
  "Logo Design",
  "Visiting Card",
  "Invitation Card",
];

const STATIC_PORTFOLIO: (PortfolioItem & {
  image: string;
  gradient: string;
})[] = [
  {
    title: "Promotion Card Design",
    description:
      "Eye-catching promotional cards to boost your brand visibility.",
    category: "Promotion Card",
    image:
      "/assets/img_20260405_024001-019d5f48-62c9-737d-9717-bc00fac94dee.png",
    gradient: "linear-gradient(135deg, #1a1040 0%, #2d1b69 100%)",
  },
  {
    title: "Product Display Design",
    description: "Premium product showcase designs that attract customers.",
    category: "Product Display",
    image:
      "/assets/bksaulqbk_20260405_215356_0000-019d5f48-66ce-73e5-be56-99e52634c8ef.png",
    gradient: "linear-gradient(135deg, #1a0e00 0%, #3d2b00 100%)",
  },
  {
    title: "Logo Design",
    description: "Memorable logos that capture your brand identity perfectly.",
    category: "Logo Design",
    image:
      "/assets/pesm7zhnzni_20260405_013158_0000-019d5f48-68b4-735d-bdad-7520981cb975.png",
    gradient: "linear-gradient(135deg, #001a2c 0%, #003d5c 100%)",
  },
  {
    title: "Visiting Card Design",
    description:
      "Professional business cards that make a powerful first impression.",
    category: "Visiting Card",
    image:
      "/assets/0e2f0705837_20260405_013500_0000-019d5f48-6d6f-732f-9ea5-96f93466dd61.png",
    gradient: "linear-gradient(135deg, #0d1a0d 0%, #1a3a1a 100%)",
  },
  {
    title: "Invitation Card Design",
    description:
      "Elegant invitation cards for weddings, events, and special occasions.",
    category: "Invitation Card",
    image:
      "/assets/afebf67c316_20260405_012600_0000-019d5f48-7063-705d-b811-1acb08fb83d1.png",
    gradient: "linear-gradient(135deg, #1a0020 0%, #3d0050 100%)",
  },
];

export function PortfolioSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: backendItems } = useGetAllPortfolioItems();

  const allItems =
    backendItems && backendItems.length > 0
      ? backendItems.map((item, i) => ({
          ...item,
          image: STATIC_PORTFOLIO[i % STATIC_PORTFOLIO.length].image,
          gradient: STATIC_PORTFOLIO[i % STATIC_PORTFOLIO.length].gradient,
        }))
      : STATIC_PORTFOLIO;

  const filtered =
    activeCategory === "All"
      ? allItems
      : allItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="section-bg section-glow-top py-24 md:py-32"
      data-ocid="portfolio.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="text-center mb-12 fade-in-up">
          <div className="text-sm font-semibold tracking-widest uppercase mb-3 text-[#22D3EE]">
            Our Work
          </div>
          <h2 className="section-heading gold-text mb-4">Portfolio Gallery</h2>
          <p className="text-[#98A2B3] max-w-md mx-auto">
            A glimpse of our creative work across various design disciplines
          </p>
        </div>

        <div
          className="flex flex-wrap justify-center gap-3 mb-12 fade-in-up"
          data-ocid="portfolio.filter.tab"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "text-[#0B0F14] font-bold"
                  : "text-[#98A2B3] hover:text-white border border-[#232A33] hover:border-[#98A2B3]"
              }`}
              style={
                activeCategory === cat
                  ? { background: "linear-gradient(135deg, #D6B56D, #E3C37C)" }
                  : { background: "transparent" }
              }
              onClick={() => setActiveCategory(cat)}
              data-ocid={`portfolio.${cat.toLowerCase().replace(/ /g, "_")}.tab`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div
            className="text-center py-16 text-[#98A2B3]"
            data-ocid="portfolio.empty_state"
          >
            No items in this category yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
            {filtered.map((item, i) => (
              <div
                key={`${item.title}-${i}`}
                className="portfolio-card fade-in-up"
                style={{ border: "1px solid #232A33" }}
                data-ocid={`portfolio.item.${i + 1}`}
              >
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="portfolio-overlay">
                  <div className="text-center">
                    <div
                      className="px-5 py-2.5 rounded-full text-sm font-bold text-[#0B0F14] mb-2"
                      style={{
                        background: "linear-gradient(135deg, #D6B56D, #E3C37C)",
                      }}
                    >
                      View Project
                    </div>
                    <div className="text-xs text-[#98A2B3]">
                      {item.category}
                    </div>
                  </div>
                </div>

                <div className="p-4" style={{ background: "#11151B" }}>
                  <div
                    className="text-xs font-semibold tracking-wider uppercase mb-1"
                    style={{ color: "#22D3EE" }}
                  >
                    {item.category}
                  </div>
                  <h3 className="text-sm font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#98A2B3] mt-1 line-clamp-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
