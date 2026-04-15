import { useEffect, useRef, useState } from "react";
import {
  useCounterAnimation,
  useScrollAnimation,
} from "../hooks/useScrollAnimation";
import type { InvestmentZone } from "../types";

const ZONES: InvestmentZone[] = [
  {
    id: "bkc",
    name: "Bandra Kurla Complex",
    subtitle: "Mumbai's Financial Capital",
    yieldRange: "5.5–7.0%",
    appreciation: "12–18% p.a.",
    description:
      "India's foremost financial district — home to SEBI, NSE, and 400+ multinational headquarters. Grade A offices command a premium for proximity to India's most concentrated corporate decision-making hub.",
    highlight: "Unmatched corporate prestige",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "andheri",
    name: "Andheri East",
    subtitle: "The IT & ITES Corridor",
    yieldRange: "6.5–8.5%",
    appreciation: "9–14% p.a.",
    description:
      "Mumbai's highest-yielding commercial micro-market. Proximity to the airport, MIDC industrial base, and deep metro connectivity create consistent occupancy and strong rental escalation.",
    highlight: "Highest rental yield in Mumbai",
    image:
      "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "lower-parel",
    name: "Lower Parel",
    subtitle: "Reimagined Mill District",
    yieldRange: "6.0–7.8%",
    appreciation: "10–16% p.a.",
    description:
      "Mumbai's boldest urban regeneration story — legacy mill land transformed into one of Asia's most ambitious mixed-use commercial destinations. Media, consulting, and luxury retail anchor this market.",
    highlight: "Exceptional capital appreciation",
    image:
      "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&q=80&auto=format&fit=crop",
  },
];

const MARQUEE_ZONES_A = [
  "Bandra Kurla Complex",
  "Andheri East",
  "Lower Parel",
  "Worli",
  "Nariman Point",
  "Goregaon",
  "Malad West",
  "Powai",
  "Thane West",
];
const MARQUEE_ZONES_B = [
  "Navi Mumbai",
  "Kurla",
  "Vikhroli",
  "Bandra Kurla Complex-2",
  "Andheri East-2",
  "Lower Parel-2",
  "Worli-2",
  "Nariman Point-2",
  "Goregaon-2",
];
const MARQUEE_ZONES = [...MARQUEE_ZONES_A, ...MARQUEE_ZONES_B];
const MARQUEE_DISPLAY = MARQUEE_ZONES.map((z) => z.replace(/-2$/, ""));

// Yield numbers: BKC low=5.5, high=7.0 / Andheri low=6.5, high=8.5 / LowerParel low=6.0, high=7.8
const YIELD_TARGETS = [
  { low: 55, high: 70 },
  { low: 65, high: 85 },
  { low: 60, high: 78 },
];

function ZoneCard({
  zone,
  index,
  isVisible,
}: { zone: InvestmentZone; index: number; isVisible: boolean }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tiltStyle, setTiltStyle] = useState<React.CSSProperties>({});
  const { ref: counterRef, count: lowCount } = useCounterAnimation(
    YIELD_TARGETS[index].low,
    1800,
    { threshold: 0.3 },
  );
  const highTarget = YIELD_TARGETS[index].high;
  const [highCount, setHighCount] = useState(0);

  useEffect(() => {
    if (lowCount > 0) {
      const ratio = lowCount / YIELD_TARGETS[index].low;
      setHighCount(Math.round(ratio * highTarget));
    }
  }, [lowCount, highTarget, index]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateY = ((x - centerX) / centerX) * 5;
    const rotateX = -((y - centerY) / centerY) * 5;
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(6px)`,
      transition: "transform 0.12s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform:
        "perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)",
      transition: "transform 0.5s ease-out",
    });
  };

  const formatDecimal = (val: number) => {
    const int = Math.floor(val / 10);
    const dec = val % 10;
    return `${int}.${dec}`;
  };

  return (
    <div
      ref={cardRef}
      className={`relative overflow-hidden group cursor-pointer ${isVisible ? "fade-up" : "opacity-0"}`}
      style={{
        animationDelay: `${(index + 1) * 0.18}s`,
        animationFillMode: "both",
        ...tiltStyle,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      data-ocid={`investment.card.${index + 1}`}
    >
      {/* Outer border glow on hover */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"
        style={{
          border: "1px solid rgba(197,162,83,0.6)",
          boxShadow:
            "0 0 24px rgba(197,162,83,0.15), inset 0 0 24px rgba(197,162,83,0.04)",
        }}
      />

      {/* Image — fills 50% of card height, with parallax scale on hover */}
      <div
        className="h-[220px] overflow-hidden relative"
        ref={counterRef as React.RefObject<HTMLDivElement>}
      >
        <img
          src={zone.image}
          alt={zone.name}
          className="w-full h-full object-cover group-hover:scale-[1.08]"
          style={{
            transition: "transform 0.6s ease-out",
            filter: "brightness(0.75) contrast(1.05)",
          }}
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(15,23,42,0.1) 0%, rgba(15,23,42,0.6) 100%)",
          }}
        />
        {/* Subtitle tag on image */}
        <div className="absolute top-4 left-4">
          <span
            className="font-cinzel text-[8px] tracking-[0.25em] uppercase px-3 py-1.5 border"
            style={{
              color: "var(--color-gold)",
              borderColor: "rgba(197,162,83,0.5)",
              backgroundColor: "rgba(15,23,42,0.7)",
              backdropFilter: "blur(8px)",
            }}
          >
            {zone.subtitle}
          </span>
        </div>
        {/* Zone name bottom-left of image */}
        <div className="absolute bottom-4 left-4">
          <h3
            className="font-cinzel font-bold"
            style={{
              fontSize: "clamp(1rem, 1.4vw, 1.15rem)",
              color: "var(--color-cream)",
              letterSpacing: "0.04em",
              textShadow: "0 2px 12px rgba(0,0,0,0.5)",
            }}
          >
            {zone.name}
          </h3>
        </div>
      </div>

      {/* Content */}
      <div
        className="p-6"
        style={{
          backgroundColor: "rgba(255,255,255,0.03)",
          borderLeft: "1px solid rgba(197,162,83,0.12)",
          borderRight: "1px solid rgba(197,162,83,0.12)",
          borderBottom: "1px solid rgba(197,162,83,0.12)",
        }}
      >
        {/* Metrics — Fraunces numbers + DM Sans labels */}
        <div
          className="grid grid-cols-2 gap-5 mb-5 pb-5"
          style={{ borderBottom: "1px solid rgba(197,162,83,0.12)" }}
        >
          <div>
            <span
              className="font-cinzel block leading-none mb-1"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--color-gold)",
                fontStyle: "italic",
              }}
            >
              {formatDecimal(lowCount)}–{formatDecimal(highCount)}%
            </span>
            <span
              className="font-inter text-[10px] uppercase tracking-[0.12em]"
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(245,245,245,0.4)",
              }}
            >
              Rental Yield
            </span>
          </div>
          <div>
            <span
              className="block leading-none mb-1"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.6rem",
                fontWeight: 700,
                color: "var(--color-cream)",
                fontStyle: "italic",
              }}
            >
              {zone.appreciation}
            </span>
            <span
              className="font-inter text-[10px] uppercase tracking-[0.12em]"
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(245,245,245,0.4)",
              }}
            >
              Capital Growth
            </span>
          </div>
        </div>

        <p
          className="font-inter text-xs leading-[1.8] mb-5"
          style={{
            fontFamily: "var(--font-body)",
            color: "rgba(245,245,245,0.52)",
          }}
        >
          {zone.description}
        </p>

        <div className="flex items-center gap-2 mb-5">
          <span
            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
            style={{ backgroundColor: "var(--color-gold)" }}
          />
          <span
            className="font-cinzel text-[9px] tracking-[0.18em] uppercase font-semibold"
            style={{ color: "var(--color-gold)" }}
          >
            {zone.highlight}
          </span>
        </div>

        <button
          type="button"
          onClick={() =>
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" })
          }
          className="btn-gold-outline w-full text-center justify-center animate-shine"
          data-ocid={`investment.cta.${index + 1}`}
        >
          Request Zone Analysis
        </button>
      </div>
    </div>
  );
}

export function InvestmentSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.05 });

  return (
    <section
      id="investment"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--color-navy)" }}
      data-ocid="investment.section"
    >
      {/* Animated gradient mesh background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 20% 40%, rgba(197,162,83,0.06) 0%, transparent 60%), radial-gradient(ellipse 60% 60% at 80% 60%, rgba(42,63,92,0.12) 0%, transparent 70%)",
          backgroundSize: "200% 200%",
          animation: "gradientShift 12s ease infinite",
        }}
        aria-hidden="true"
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={ref} className="text-center max-w-3xl mx-auto mb-16">
          <p
            className={`font-cinzel text-[9px] tracking-[0.35em] uppercase mb-4 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{ color: "var(--color-gold)", animationFillMode: "both" }}
          >
            Strategic Investment
          </p>
          <h2
            className={`mb-4 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              fontStyle: "italic",
              color: "var(--color-cream)",
              lineHeight: 1.2,
              animationDelay: "0.1s",
              animationFillMode: "both",
              letterSpacing: "0.02em",
            }}
          >
            Mumbai's High-Yield{" "}
            <span style={{ color: "var(--color-gold)" }}>Investment Zones</span>
          </h2>
          <div
            className={`mx-auto mb-5 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              width: "4rem",
              height: "2px",
              background:
                "linear-gradient(90deg, var(--color-gold), var(--color-gold-dark))",
              animationDelay: "0.15s",
              animationFillMode: "both",
            }}
          />
          <p
            className={`font-inter text-sm leading-[1.85] ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              fontFamily: "var(--font-body)",
              color: "rgba(245,245,245,0.5)",
              animationDelay: "0.2s",
              animationFillMode: "both",
            }}
          >
            Our advisory team has tracked these micro-markets across three
            market cycles. We advise on entry timing, asset selection, and yield
            optimisation — not just transactions.
          </p>
        </div>

        {/* Zone cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {ZONES.map((zone, i) => (
            <ZoneCard
              key={zone.id}
              zone={zone}
              index={i}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>

      {/* Marquee ticker */}
      <div
        className="mt-20 overflow-hidden border-t border-b py-4"
        style={{
          borderColor: "rgba(197,162,83,0.12)",
          backgroundColor: "rgba(197,162,83,0.03)",
        }}
        aria-hidden="true"
      >
        <div
          className="flex gap-10 whitespace-nowrap"
          style={{
            animation: "marqueeScroll 30s linear infinite",
            width: "max-content",
          }}
        >
          {MARQUEE_ZONES.map((key, i) => (
            <span key={key} className="flex items-center gap-4">
              <span
                className="font-cinzel text-[9px] tracking-[0.25em] uppercase"
                style={{ color: "rgba(197,162,83,0.4)" }}
              >
                {MARQUEE_DISPLAY[i]}
              </span>
              <span
                className="w-1 h-1 rounded-full flex-shrink-0"
                style={{ backgroundColor: "rgba(197,162,83,0.25)" }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* Bottom accent */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
      />

      <style>{`
        @keyframes marqueeScroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
