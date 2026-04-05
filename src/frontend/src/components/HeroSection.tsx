import { HeroParticles } from "./HeroParticles";

export function HeroSection() {
  const scrollToPortfolio = () => {
    document
      .getElementById("portfolio")
      ?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  const stats = [
    { value: "50+", label: "Projects Done" },
    { value: "3+", label: "Years Experience" },
    { value: "100%", label: "Client Satisfaction" },
  ];

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ backgroundColor: "#07090C" }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/assets/generated/hero-bg.dim_1920x1080.jpg')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.35,
        }}
      />

      {/* Gradient overlay blobs */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          className="blob-glow absolute"
          style={{
            top: "-15%",
            left: "-10%",
            width: "55%",
            height: "70%",
            background:
              "radial-gradient(ellipse, rgba(7,30,38,0.7) 0%, transparent 70%)",
          }}
        />
        <div
          className="blob-glow absolute"
          style={{
            bottom: "-20%",
            right: "-10%",
            width: "55%",
            height: "70%",
            background:
              "radial-gradient(ellipse, rgba(11,90,107,0.35) 0%, transparent 70%)",
            animationDelay: "4s",
          }}
        />
      </div>

      {/* Particles */}
      <HeroParticles />

      {/* Content */}
      <div
        className="relative z-10 max-w-[900px] mx-auto px-6 text-center"
        style={{ paddingTop: "80px" }}
      >
        {/* Center Logo above title */}
        <div className="flex justify-center mb-6">
          <div
            className="w-24 h-24 rounded-full overflow-hidden"
            style={{
              boxShadow:
                "0 0 32px rgba(214,181,109,0.5), 0 0 64px rgba(214,181,109,0.15)",
              border: "3px solid rgba(214,181,109,0.6)",
            }}
          >
            <img
              src="/assets/img_20260402_024107_817-019d5f48-5cdf-741e-a214-579b532dc674.webp"
              alt="Creative Graphics Studio Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-8"
          style={{
            background: "rgba(34,211,238,0.1)",
            border: "1px solid rgba(34,211,238,0.3)",
            color: "#22D3EE",
            letterSpacing: "0.08em",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]"
            style={{ boxShadow: "0 0 6px #22D3EE" }}
          />
          Available for New Projects
        </div>

        <h1
          className="font-black uppercase mb-6"
          style={{
            fontSize: "clamp(2.6rem, 7vw, 5rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            background:
              "linear-gradient(135deg, #D6B56D 0%, #E3C37C 50%, #D6B56D 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          data-ocid="hero.section"
        >
          Creative Graphics
          <br />
          Studio
        </h1>

        <p
          className="font-semibold text-white mb-4"
          style={{
            fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
            letterSpacing: "0.01em",
          }}
        >
          Turning Your Ideas into Premium Designs
        </p>

        <p
          className="mx-auto mb-10 leading-relaxed"
          style={{
            color: "#98A2B3",
            maxWidth: "560px",
            fontSize: "1rem",
          }}
        >
          Professional graphic design services that elevate your brand. From
          logos to marketing materials, we craft visuals that speak volumes.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            className="btn-gold px-8 py-3.5 text-sm font-bold tracking-wide"
            onClick={scrollToPortfolio}
            data-ocid="hero.view_work.button"
          >
            View Our Work
          </button>
          <button
            type="button"
            className="btn-cyan px-8 py-3.5 text-sm font-semibold"
            onClick={scrollToContact}
            data-ocid="hero.contact.button"
          >
            Get In Touch
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto">
          {stats.map((stat) => (
            <div key={stat.value} className="text-center">
              <div
                className="font-black text-2xl md:text-3xl gold-text"
                style={{ letterSpacing: "-0.02em" }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-[#98A2B3] mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-50">
        <span className="text-xs text-[#98A2B3] tracking-widest uppercase">
          Scroll
        </span>
        <div
          className="w-px h-10"
          style={{
            background:
              "linear-gradient(to bottom, rgba(34,211,238,0.8), transparent)",
          }}
        />
      </div>
    </section>
  );
}
