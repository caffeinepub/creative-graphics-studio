import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContactMessage } from "../hooks/useQueries";

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const {
    mutate: submitContact,
    isPending,
    isSuccess,
  } = useSubmitContactMessage();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      toast.error("Please fill in all fields.");
      return;
    }
    submitContact(formData, {
      onSuccess: () => {
        toast.success("Message sent! We'll get back to you soon. ✨");
        setFormData({ name: "", email: "", message: "" });
      },
      onError: () => {
        toast.error("Failed to send message. Please try WhatsApp instead.");
      },
    });
  };

  return (
    <section
      id="contact"
      className="section-bg section-glow-top py-24 md:py-32"
      data-ocid="contact.section"
    >
      <div className="max-w-[1240px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 fade-in-up">
          <div className="text-sm font-semibold tracking-widest uppercase mb-3 text-[#22D3EE]">
            Let&apos;s Connect
          </div>
          <h2 className="section-heading gold-text mb-4">Get In Touch</h2>
          <p className="text-[#98A2B3] max-w-md mx-auto">
            Ready to bring your vision to life? Let&apos;s create something
            amazing together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div className="fade-in-up">
            <h3 className="text-2xl font-bold text-white mb-3">
              Let&apos;s Create Something Amazing
            </h3>
            <p className="text-[#98A2B3] mb-8 leading-relaxed">
              Whether you need a brand-new identity, marketing materials, or
              social media graphics — I&apos;m here to help. Reach out via
              WhatsApp for the fastest response.
            </p>

            {/* Contact links */}
            <div className="flex flex-col gap-5">
              <a
                href="https://wa.me/917425949122"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl card-hover group"
                style={{ background: "#11151B" }}
                data-ocid="contact.whatsapp.link"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(34,211,238,0.1)",
                    border: "1px solid rgba(34,211,238,0.25)",
                    color: "#22D3EE",
                  }}
                >
                  <WhatsAppIcon size={22} />
                </div>
                <div>
                  <div className="text-xs text-[#98A2B3] font-medium uppercase tracking-wider mb-0.5">
                    WhatsApp
                  </div>
                  <div className="text-white font-semibold">7425949122</div>
                  <div className="text-xs text-[#22D3EE]">
                    Click to chat directly
                  </div>
                </div>
              </a>

              <a
                href="https://instagram.com/creativegraphics.studio"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-xl card-hover group"
                style={{ background: "#11151B" }}
                data-ocid="contact.instagram.link"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(214,181,109,0.1)",
                    border: "1px solid rgba(214,181,109,0.25)",
                    color: "#D6B56D",
                  }}
                >
                  <InstagramIcon size={22} />
                </div>
                <div>
                  <div className="text-xs text-[#98A2B3] font-medium uppercase tracking-wider mb-0.5">
                    Instagram
                  </div>
                  <div className="text-white font-semibold">
                    @creativegraphics.studio
                  </div>
                  <div className="text-xs text-[#D6B56D]">Follow our work</div>
                </div>
              </a>

              <div
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{
                  background: "#11151B",
                  border: "1px solid #232A33",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(34,211,238,0.08)",
                    border: "1px solid rgba(34,211,238,0.2)",
                    color: "#22D3EE",
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="w-5 h-5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12,6 12,12 16,14" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-[#98A2B3] font-medium uppercase tracking-wider mb-0.5">
                    Working Hours
                  </div>
                  <div className="text-white font-semibold">Mon – Sat</div>
                  <div className="text-xs text-[#98A2B3]">9 AM – 8 PM</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="fade-in-up">
            <div
              className="rounded-2xl p-8"
              style={{
                background: "#11151B",
                border: "1px solid #232A33",
              }}
              data-ocid="contact.form.panel"
            >
              <h3 className="text-lg font-bold text-white mb-6">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-medium text-[#98A2B3] uppercase tracking-wider mb-2 block"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    placeholder="Kishan Patel"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, name: e.target.value }))
                    }
                    data-ocid="contact.name.input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-medium text-[#98A2B3] uppercase tracking-wider mb-2 block"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="form-input"
                    placeholder="hello@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, email: e.target.value }))
                    }
                    data-ocid="contact.email.input"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-[#98A2B3] uppercase tracking-wider mb-2 block"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    className="form-input resize-none"
                    placeholder="Tell me about your project..."
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, message: e.target.value }))
                    }
                    data-ocid="contact.message.textarea"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isPending || isSuccess}
                  className="btn-gold py-3.5 text-sm font-bold w-full flex items-center justify-center gap-2"
                  data-ocid="contact.submit.button"
                >
                  {isPending && <Loader2 size={16} className="animate-spin" />}
                  {isPending
                    ? "Sending..."
                    : isSuccess
                      ? "Message Sent! ✔"
                      : "Send Message"}
                </button>

                {isSuccess && (
                  <div
                    className="text-center text-sm text-[#22D3EE] rounded-xl p-3"
                    style={{ background: "rgba(34,211,238,0.08)" }}
                    data-ocid="contact.success_state"
                  >
                    ✨ Thank you! We&apos;ll get back to you within 24 hours.
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
