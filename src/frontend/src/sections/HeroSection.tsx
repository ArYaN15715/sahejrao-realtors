import { useEffect, useRef, useState } from "react";
import { useParallax, useScrollAnimation } from "../hooks/useScrollAnimation";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1599930113854-d6d7fd521f10?w=1920&q=85&auto=format&fit=crop";

export function HeroSection() {
  const { ref: contentRef, isVisible } = useScrollAnimation({
    threshold: 0.05,
  });
  const { ref: sectionRef, translateY } = useParallax(0.2);
  const [loaded, setLoaded] = useState(false);
  const [ruleVisible, setRuleVisible] = useState(false);
  const ruleRef = useRef<HTMLDivElement>(null);

  // Animate gold rule after image loads + brief delay
  useEffect(() => {
    if (!isVisible) return;
    const t = setTimeout(() => setRuleVisible(true), 400);
    return () => clearTimeout(t);
  }, [isVisible]);

  const scrollToProperties = () => {
    document
      .getElementById("properties")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      data-ocid="hero.section"
      style={{ willChange: "auto" }}
    >
      {/* ── Parallax background ────────────────────────────────────────── */}
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ willChange: "transform" }}
      >
        <div
          style={{
            position: "absolute",
            inset: "-12% 0",
            transform: `translateY(${translateY}px)`,
            willChange: "transform",
          }}
        >
          <img
            src={HERO_IMAGE}
            alt="Mumbai commercial skyline at night"
            className="w-full h-full object-cover"
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            style={{
              transition: "opacity 1.2s ease",
              opacity: loaded ? 1 : 0,
            }}
          />
        </div>

        {/* Layer 1 — dark navy vignette from bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(15,23,42,0.97) 0%, rgba(15,23,42,0.78) 35%, rgba(15,23,42,0.2) 70%, transparent 100%)",
          }}
        />

        {/* Layer 2 — gold warmth from left edge */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(95deg, rgba(197,162,83,0.13) 0%, rgba(139,107,46,0.05) 28%, transparent 55%)",
          }}
        />

        {/* Layer 3 — top darkness for text readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,23,42,0.72) 0%, rgba(15,23,42,0.3) 22%, transparent 45%)",
          }}
        />

        {/* Gold accent line at bottom */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px"
          style={{
            background:
              "linear-gradient(90deg, var(--color-gold) 0%, var(--color-gold-dark) 60%, transparent 100%)",
          }}
        />
      </div>

      {/* ── Content ──────────────────────────────────────────────────────── */}
      <div className="relative z-overlay max-w-7xl mx-auto px-6 lg:px-14 py-28 pt-36">
        <div ref={contentRef} className="max-w-[700px]">
          {/* Trust badge */}
          <div
            className={`inline-flex items-center gap-3 px-4 py-2 mb-6 border ${
              isVisible ? "fade-up" : "opacity-0"
            }`}
            style={{
              borderColor: "rgba(197,162,83,0.45)",
              backgroundColor: "rgba(197,162,83,0.07)",
              backdropFilter: "blur(8px)",
              animationDelay: "0.05s",
              animationFillMode: "both",
            }}
            data-ocid="hero.trust_badge"
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-float"
              style={{ backgroundColor: "var(--color-gold)", flexShrink: 0 }}
            />
            <span
              className="font-cinzel text-[9px] tracking-[0.28em] uppercase font-semibold"
              style={{ color: "var(--color-gold)" }}
            >
              Mumbai's Most Trusted Commercial Advisory
            </span>
            <span
              className="w-px h-3 mx-0.5"
              style={{ backgroundColor: "rgba(197,162,83,0.4)" }}
            />
            <span
              className="font-cinzel text-[9px] tracking-[0.2em]"
              style={{ color: "rgba(197,162,83,0.65)" }}
            >
              Est. 2001
            </span>
          </div>

          {/* Animated gold rule — grows from 0 → 60px */}
          <div
            ref={ruleRef}
            className="mb-8"
            style={{
              height: "2px",
              background:
                "linear-gradient(90deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)",
              width: ruleVisible ? "60px" : "0px",
              transition: "width 0.8s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            aria-hidden="true"
          />

          {/* Headline — Fraunces editorial, italic first word */}
          <h1
            className={`leading-[1.04] tracking-[-0.01em] text-[#F5F5F5] mb-7 ${
              isVisible ? "fade-up" : "opacity-0"
            }`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2.8rem, 6.5vw, 5.25rem)",
              fontWeight: 700,
              animationDelay: "0.2s",
              animationFillMode: "both",
            }}
            data-ocid="hero.headline"
          >
            <span
              className="text-clip-reveal inline-block"
              style={{
                fontStyle: "italic",
                color: "var(--color-gold)",
                animationDelay: "0.3s",
                animationFillMode: "both",
              }}
            >
              Expert
            </span>{" "}
            <span
              className="text-clip-reveal inline-block"
              style={{ animationDelay: "0.5s", animationFillMode: "both" }}
            >
              Commercial Real Estate
            </span>
            <br />
            <span
              className="text-clip-reveal inline-block"
              style={{ animationDelay: "0.7s", animationFillMode: "both" }}
            >
              in Mumbai
            </span>
          </h1>

          {/* Sub-headline */}
          <p
            className={`leading-relaxed mb-10 max-w-[520px] ${
              isVisible ? "fade-up" : "opacity-0"
            }`}
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "clamp(0.975rem, 1.5vw, 1.1rem)",
              color: "rgba(245,245,245,0.7)",
              letterSpacing: "0.01em",
              animationDelay: "0.55s",
              animationFillMode: "both",
            }}
            data-ocid="hero.subheadline"
          >
            Bespoke advisory for discerning corporations &amp; investors. 25
            years of Mumbai market leadership. ₹10,000 Cr+ in closed
            transactions.
          </p>

          {/* CTAs */}
          <div
            className={`flex flex-col sm:flex-row gap-4 ${
              isVisible ? "fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.72s", animationFillMode: "both" }}
          >
            <button
              type="button"
              onClick={scrollToProperties}
              className="btn-gold animate-shine border-glow-gold"
              data-ocid="hero.primary_cta"
            >
              Explore Properties
            </button>
            <a
              href="https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20schedule%20an%20advisory%20consultation%20with%20Sahejrao%20Realtors."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-outline flex items-center gap-2"
              data-ocid="hero.whatsapp_cta"
            >
              <WhatsAppIcon />
              Request Consultation
            </a>
          </div>

          {/* Microcopy */}
          <p
            className={`text-xs mt-5 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(245,245,245,0.38)",
              letterSpacing: "0.04em",
              animationDelay: "0.85s",
              animationFillMode: "both",
            }}
          >
            Confidential advisory. No obligation. Response within 2 hours.
          </p>
        </div>
      </div>

      {/* ── Floating scroll indicator ──────────────────────────────────── */}
      <ScrollIndicator />
    </section>
  );
}

/* Animated vertical scroll line with travelling dot */
function ScrollIndicator() {
  return (
    <div
      className="absolute bottom-10 right-10 lg:right-14 flex flex-col items-center gap-3"
      aria-hidden="true"
    >
      <span
        className="font-cinzel text-[7px] tracking-[0.35em] uppercase"
        style={{ color: "rgba(197,162,83,0.5)", writingMode: "vertical-rl" }}
      >
        Scroll
      </span>
      {/* Vertical line container */}
      <div
        className="relative overflow-hidden"
        style={{ width: "1px", height: "56px" }}
      >
        {/* Static track */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(197,162,83,0.2)" }}
        />
        {/* Travelling dot */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            width: "3px",
            height: "10px",
            borderRadius: "2px",
            background:
              "linear-gradient(to bottom, var(--color-gold), var(--color-gold-dark))",
            animation: "scrollDot 2s ease-in-out infinite",
          }}
        />
      </div>
      <style>{`
        @keyframes scrollDot {
          0%   { top: -10px; opacity: 0; }
          20%  { opacity: 1; }
          80%  { opacity: 1; }
          100% { top: 56px; opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
