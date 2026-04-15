import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { label: "Properties", href: "#properties" },
  { label: "Investment", href: "#investment" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b border-[#e8e4dc] shadow-premium"
          : "bg-white/90 backdrop-blur-sm border-b border-transparent"
      }`}
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo — Fraunces display font */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex flex-col leading-none group"
            data-ocid="navbar.logo"
          >
            <span
              className="font-bold tracking-[0.2em] text-[15px] uppercase transition-fast"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-navy)",
              }}
            >
              Sahejrao
            </span>
            <span
              className="font-normal tracking-[0.35em] text-[8px] uppercase"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--color-gold)",
              }}
            >
              Realtors
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-8"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className={`nav-link ${
                  activeSection === link.href.replace("#", "") ? "active" : ""
                }`}
                data-ocid={`navbar.link.${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+919876543210"
              className="flex items-center gap-2 nav-link"
              data-ocid="navbar.phone_link"
            >
              <Phone
                size={12}
                strokeWidth={1.5}
                style={{ color: "var(--color-gold)" }}
              />
              <span
                className="text-xs"
                style={{
                  fontFamily: "var(--font-body)",
                  color: "var(--color-navy)",
                }}
              >
                +91 98765 43210
              </span>
            </a>
            {/* CTA with border-glow-gold animation */}
            <button
              type="button"
              onClick={() => handleNavClick("#properties")}
              className="btn-gold animate-shine border-glow-gold"
              data-ocid="navbar.cta_button"
            >
              Explore Properties
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="md:hidden p-2 transition-fast"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            data-ocid="navbar.mobile_menu_button"
          >
            {menuOpen ? (
              <X size={22} style={{ color: "var(--color-navy)" }} />
            ) : (
              <Menu size={22} style={{ color: "var(--color-navy)" }} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          className="md:hidden bg-white border-t border-[#e8e4dc] shadow-elevated"
          data-ocid="navbar.mobile_menu"
        >
          <nav className="flex flex-col px-6 py-6 gap-5">
            {NAV_LINKS.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => handleNavClick(link.href)}
                className="nav-link text-left py-1"
                data-ocid={`navbar.mobile_link.${link.label.toLowerCase()}`}
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                handleNavClick("#contact");
                setMenuOpen(false);
              }}
              className="btn-gold text-center mt-2"
              data-ocid="navbar.mobile_cta_button"
            >
              Explore Properties
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
