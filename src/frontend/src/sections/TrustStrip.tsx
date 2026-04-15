import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

interface StatConfig {
  prefix: string;
  target: number;
  suffix: string;
  label: string;
  sub: string;
}

const STATS: StatConfig[] = [
  {
    prefix: "₹",
    target: 850,
    suffix: "Cr+",
    label: "Portfolio Managed",
    sub: "Across Mumbai's key districts",
  },
  {
    prefix: "",
    target: 25,
    suffix: "+",
    label: "Years of Expertise",
    sub: "Trusted by top corporations",
  },
  {
    prefix: "",
    target: 500,
    suffix: "+",
    label: "Properties Transacted",
    sub: "Office, retail, investment",
  },
  {
    prefix: "",
    target: 100,
    suffix: "%",
    label: "Transparent Advisory",
    sub: "No hidden charges, ever",
  },
];

function AnimatedStat({
  stat,
  index,
  isVisible,
}: {
  stat: StatConfig;
  index: number;
  isVisible: boolean;
}) {
  const [count, setCount] = useState(0);
  const [barWidth, setBarWidth] = useState(0);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number | null>(null);
  const duration = 1800 + index * 200;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!isVisible) return;

    if (prefersReduced) {
      setCount(stat.target);
      setBarWidth(100);
      return;
    }

    startRef.current = null;

    const animate = (timestamp: number) => {
      if (startRef.current === null) startRef.current = timestamp;
      const elapsed = timestamp - startRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      setCount(Math.round(eased * stat.target));
      setBarWidth(Math.round(eased * 100));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isVisible, stat.target, duration]);

  return (
    <div
      className="relative px-8 py-12 text-center flex flex-col items-center"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.6s ease-out ${index * 0.15}s, transform 0.6s ease-out ${index * 0.15}s`,
      }}
      data-ocid={`trust_strip.stat.${index + 1}`}
    >
      {/* Animated gold bar */}
      <div
        className="mb-6 h-px overflow-hidden"
        style={{ width: "3.5rem", backgroundColor: "rgba(197,162,83,0.15)" }}
        aria-hidden="true"
      >
        <div
          style={{
            height: "2px",
            width: `${barWidth}%`,
            background:
              "linear-gradient(90deg, var(--color-gold), var(--color-gold-light))",
            transition: `width ${duration}ms cubic-bezier(0.2, 0, 0.3, 1)`,
            boxShadow: "0 0 8px rgba(197,162,83,0.6)",
          }}
        />
      </div>

      {/* Animated number */}
      <div
        className="font-cinzel font-bold tracking-tight leading-none mb-2"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2.8rem, 5vw, 4rem)",
          color: "var(--color-gold)",
          fontStyle: "italic",
          textShadow: "0 2px 20px rgba(197,162,83,0.25)",
        }}
      >
        {stat.prefix}
        {count.toLocaleString()}
        {stat.suffix}
      </div>

      {/* Label */}
      <div
        className="font-cinzel text-[10px] font-semibold uppercase tracking-[0.2em] mb-2"
        style={{ color: "rgba(245,245,245,0.9)" }}
      >
        {stat.label}
      </div>

      {/* Sub */}
      <div
        className="font-inter text-[11px] leading-relaxed"
        style={{ color: "rgba(245,245,245,0.38)" }}
      >
        {stat.sub}
      </div>
    </div>
  );
}

export function TrustStrip() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <section
      className="relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #0a1020 0%, #0f172a 40%, #111827 70%, #0a1020 100%)",
        backgroundSize: "400% 400%",
        animation: "gradientShift 8s ease infinite",
      }}
      data-ocid="trust_strip.section"
    >
      {/* Mesh overlay for depth */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(197,162,83,0.04) 0%, transparent 70%)",
        }}
      />
      {/* Top gold hairline */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(197,162,83,0.4), transparent)",
        }}
      />
      {/* Bottom gold hairline */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(197,162,83,0.25), transparent)",
        }}
      />

      <div ref={ref} className="max-w-7xl mx-auto px-6 lg:px-10 relative">
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="relative">
              {/* Vertical divider (gold, 40% height, centered) — skip last */}
              {i < STATS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="absolute right-0 top-1/2 -translate-y-1/2 w-px"
                  style={{
                    height: "40%",
                    background:
                      "linear-gradient(180deg, transparent, rgba(197,162,83,0.35), transparent)",
                  }}
                />
              )}
              {/* On mobile, hide vertical dividers for even columns at the right edge */}
              <AnimatedStat stat={stat} index={i} isVisible={isVisible} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
