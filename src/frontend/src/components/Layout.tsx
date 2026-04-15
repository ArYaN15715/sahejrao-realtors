import type { ReactNode } from "react";
import { Navbar } from "./Navbar";

interface LayoutProps {
  children: ReactNode;
}

const FOOTER_LINKS = {
  quickLinks: [
    { label: "Home", href: "#hero" },
    { label: "Properties", href: "#properties" },
    { label: "Investment Zones", href: "#investment" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ],
  services: [
    "Commercial Buying",
    "Office Leasing",
    "Investment Advisory",
    "Portfolio Consulting",
  ],
};

export function Layout({ children }: LayoutProps) {
  const currentYear = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  const handleFooterNavClick = (href: string) => {
    if (href === "#hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-cream)" }}
    >
      <Navbar />
      <main className="flex-1 pt-[72px]">{children}</main>

      {/* Footer */}
      <footer
        style={{ backgroundColor: "var(--color-navy)" }}
        data-ocid="footer"
      >
        {/* Animated gradient top border */}
        <div
          className="h-px w-full gradient-animated"
          style={{
            background:
              "linear-gradient(90deg, transparent 0%, var(--color-gold) 40%, var(--color-gold-dark) 60%, transparent 100%)",
            backgroundSize: "200% 100%",
            animation: "gradientShift 8s ease infinite",
          }}
          aria-hidden="true"
        />

        {/* Top footer */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {/* Brand column */}
            <div className="lg:col-span-1">
              <div className="mb-6">
                <div
                  className="font-bold tracking-[0.2em] text-base uppercase mb-1"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-cream)",
                  }}
                >
                  Sahejrao
                </div>
                <div
                  className="font-normal tracking-[0.35em] text-[9px] uppercase"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--color-gold)",
                  }}
                >
                  Realtors
                </div>
              </div>
              <p
                className="text-sm leading-relaxed mb-6"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "rgba(245,245,245,0.6)",
                }}
              >
                Bespoke commercial real estate advisory for discerning
                corporations and investors across Mumbai's premier business
                districts.
              </p>
              <div className="flex gap-3">
                {["L", "I", "F"].map((initial, idx) => {
                  const labels = ["LinkedIn", "Instagram", "Facebook"];
                  return (
                    <a
                      key={labels[idx]}
                      href={`https://www.${labels[idx].toLowerCase()}.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={labels[idx]}
                      className="w-9 h-9 border flex items-center justify-center transition-fast"
                      style={{
                        borderColor: "rgba(197,162,83,0.3)",
                        color: "rgba(245,245,245,0.5)",
                      }}
                      data-ocid={`footer.social_${labels[idx].toLowerCase()}`}
                    >
                      <span
                        className="text-[9px] font-bold uppercase tracking-widest"
                        style={{ fontFamily: "var(--font-display)" }}
                      >
                        {initial}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick links */}
            <div>
              <h4
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                }}
              >
                Quick Links
              </h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.quickLinks.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => handleFooterNavClick(link.href)}
                      className="text-sm transition-fast text-left"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: "rgba(245,245,245,0.6)",
                      }}
                      data-ocid={`footer.link.${link.label.toLowerCase().replace(/\s+/g, "_")}`}
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                }}
              >
                Services
              </h4>
              <ul className="space-y-3">
                {FOOTER_LINKS.services.map((service) => (
                  <li
                    key={service}
                    className="text-sm"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.6)",
                    }}
                  >
                    {service}
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4
                className="text-xs font-semibold tracking-[0.2em] uppercase mb-5"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--color-gold)",
                }}
              >
                Contact
              </h4>
              <div className="space-y-4">
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.35)",
                    }}
                  >
                    Office
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.7)",
                    }}
                  >
                    Goregaon East, Mumbai — 400 063
                  </p>
                </div>
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.35)",
                    }}
                  >
                    Phone
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="text-sm transition-fast"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.7)",
                    }}
                    data-ocid="footer.phone_link"
                  >
                    +91 98765 43210
                  </a>
                </div>
                <div>
                  <p
                    className="text-xs uppercase tracking-wider mb-1"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.35)",
                    }}
                  >
                    Email
                  </p>
                  <a
                    href="mailto:info@sahejraorealtors.com"
                    className="text-sm transition-fast"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(245,245,245,0.7)",
                    }}
                    data-ocid="footer.email_link"
                  >
                    info@sahejraorealtors.com
                  </a>
                </div>
                <a
                  href="https://wa.me/919876543210?text=Hello%2C%20I%20am%20interested%20in%20commercial%20properties%20in%20Mumbai.%20Please%20get%20in%20touch."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-2 transition-fast"
                  style={{ color: "var(--color-gold)" }}
                  data-ocid="footer.whatsapp_link"
                >
                  <span
                    className="text-xs tracking-[0.1em] uppercase"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    WhatsApp Us
                  </span>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t"
          style={{ borderColor: "rgba(197,162,83,0.15)" }}
        >
          <div className="max-w-7xl mx-auto px-6 lg:px-10 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
            <p
              className="text-xs"
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(245,245,245,0.4)",
              }}
            >
              © {currentYear} Sahejrao Realtors. All rights reserved.
            </p>
            <p
              className="text-xs"
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(245,245,245,0.3)",
              }}
            >
              Built with love using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-fast"
                style={{ color: "rgba(245,245,245,0.45)" }}
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
