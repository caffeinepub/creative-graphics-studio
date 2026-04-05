const stats = [
  { value: "50+", label: "Projects Completed" },
  { value: "3+", label: "Years Experience" },
  { value: "100%", label: "Client Satisfaction" },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="section-bg py-24 md:py-32"
      data-ocid="about.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile visual */}
          <div className="flex justify-center lg:justify-start fade-in-up">
            <div className="relative">
              {/* Outer glow ring */}
              <div
                className="w-64 h-64 md:w-72 md:h-72 rounded-full absolute -inset-3"
                style={{
                  background:
                    "radial-gradient(circle, rgba(214,181,109,0.18) 0%, transparent 70%)",
                }}
              />
              {/* Profile photo circle */}
              <div
                className="w-64 h-64 md:w-72 md:h-72 rounded-full relative overflow-hidden"
                style={{
                  border: "2px solid rgba(214,181,109,0.3)",
                  boxShadow:
                    "0 0 40px rgba(214,181,109,0.15), inset 0 0 40px rgba(0,0,0,0.4)",
                }}
              >
                <img
                  src="/assets/img_20260115_162849-019d5f5a-ca24-7675-bc0b-f67c27acda4e.jpg"
                  alt="Kishan - Graphic Designer"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Floating badge */}
              <div
                className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl text-xs font-semibold"
                style={{
                  background: "linear-gradient(135deg, #D6B56D, #E3C37C)",
                  color: "#0B0F14",
                  boxShadow: "0 4px 20px rgba(214,181,109,0.4)",
                }}
              >
                ✦ Premium Designer
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="fade-in-up">
            <div className="text-sm font-semibold tracking-widest uppercase mb-3 text-[#22D3EE]">
              About Me
            </div>
            <h2 className="section-heading gold-text mb-6">Meet Kishan</h2>

            <p
              className="text-[#98A2B3] leading-relaxed mb-6"
              style={{ fontSize: "1rem" }}
            >
              Hi, I&apos;m{" "}
              <span className="text-white font-semibold">Kishan</span>, a
              passionate graphic designer with a keen eye for detail and a love
              for creating stunning visual experiences. I specialize in
              transforming ideas into powerful visual communications that
              resonate with your audience and elevate your brand presence.
            </p>

            <p
              className="text-[#98A2B3] leading-relaxed mb-8"
              style={{ fontSize: "1rem" }}
            >
              With expertise spanning invitation design, digital marketing,
              brand identity, and print media, I bring a holistic approach to
              every project — blending creativity with strategic thinking to
              deliver results that truly stand out.
            </p>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {stats.map((stat) => (
                <div
                  key={stat.value}
                  className="card-hover rounded-xl p-4 text-center"
                  style={{
                    background: "rgba(17,21,27,0.9)",
                    border: "1px solid #232A33",
                  }}
                >
                  <div className="text-2xl font-black gold-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#98A2B3] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn-gold px-7 py-3 text-sm font-bold"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              data-ocid="about.contact.button"
            >
              Work With Me
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
