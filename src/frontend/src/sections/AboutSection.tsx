import { motion } from "motion/react";
import { useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

const BULLET_POINTS = [
  "Independent advisory — no developer conflicts or inventory bias",
  "Exclusive access to off-market listings unavailable to the public",
  "Full transaction support: legal, financial, and regulatory",
];

function GoldDrawSVG({ isVisible }: { isVisible: boolean }) {
  return (
    <svg
      viewBox="0 0 160 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="absolute"
      style={{
        top: "-28px",
        right: "-20px",
        width: "160px",
        height: "80px",
        overflow: "visible",
      }}
      aria-hidden="true"
    >
      {/* Decorative L-shaped gold line that draws itself in */}
      <path
        d="M 10 70 L 10 10 L 150 10"
        stroke="var(--color-gold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="300"
        strokeDashoffset="300"
        style={
          isVisible
            ? {
                strokeDashoffset: 0,
                transition:
                  "stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1) 0.4s",
              }
            : {}
        }
      />
      {/* Small corner accent dot */}
      <circle
        cx="10"
        cy="10"
        r="3"
        fill="var(--color-gold)"
        style={
          isVisible
            ? {
                opacity: 1,
                transition: "opacity 0.3s ease 1.6s",
              }
            : { opacity: 0 }
        }
      />
    </svg>
  );
}

export function AboutSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.08 });
  const imageRef = useRef<HTMLDivElement>(null);
  const [imgTilt, setImgTilt] = useState<React.CSSProperties>({});

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = imageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = (x / rect.width - 0.5) * 6;
    const rotateX = -(y / rect.height - 0.5) * 6;
    setImgTilt({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: "transform 0.1s ease-out",
    });
  };

  const handleMouseLeave = () => {
    setImgTilt({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.6s ease-out",
    });
  };

  return (
    <section
      id="about"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--color-cream)" }}
      data-ocid="about.section"
    >
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 85% 40%, rgba(197,162,83,0.04) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div
          ref={ref}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
        >
          {/* Left: Layered images */}
          <div
            className={`relative ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{ animationFillMode: "both" }}
          >
            {/* Behind image — offset, lower opacity */}
            <div
              className="absolute overflow-hidden"
              style={{
                top: "20px",
                left: "20px",
                right: "-20px",
                bottom: "-20px",
                zIndex: 0,
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1524813686514-a57563d77965?w=800&q=80&auto=format&fit=crop"
                alt=""
                className="w-full h-full object-cover"
                style={{ opacity: 0.3, filter: "saturate(0.8)" }}
                loading="lazy"
                aria-hidden="true"
              />
            </div>

            {/* Main image */}
            <div
              ref={imageRef}
              className="relative"
              style={{ zIndex: 1, ...imgTilt }}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <img
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=800&q=80&auto=format&fit=crop"
                alt="Sahejrao Realtors — executive advisory boardroom"
                className="w-full object-cover shadow-depth-xl"
                style={{ height: "480px" }}
                loading="lazy"
              />

              {/* Gold frame corner accents */}
              <div
                className="absolute -bottom-4 -right-4 w-24 h-24 border-r-2 border-b-2"
                style={{ borderColor: "var(--color-gold)", zIndex: 2 }}
              />
              <div
                className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2"
                style={{
                  borderColor: "var(--color-gold)",
                  zIndex: 2,
                  opacity: 0.5,
                }}
              />

              {/* Decorative SVG draw-in line */}
              <GoldDrawSVG isVisible={isVisible} />
            </div>

            {/* Floating stat badge with float animation */}
            <div
              className="absolute animate-float shadow-depth-lg"
              style={{
                bottom: "2rem",
                left: "1.5rem",
                zIndex: 2,
                backgroundColor: "var(--color-navy)",
                padding: "1.25rem 1.5rem",
                borderLeft: "2px solid var(--color-gold)",
              }}
            >
              <span
                className="block leading-none mb-1"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "2rem",
                  fontWeight: 700,
                  fontStyle: "italic",
                  color: "var(--color-gold)",
                }}
              >
                25+
              </span>
              <span
                className="font-cinzel text-[9px] tracking-[0.2em] uppercase"
                style={{ color: "rgba(245,245,245,0.65)" }}
              >
                Years of Expertise
              </span>
            </div>

            {/* Second stat badge */}
            <div
              className="absolute shadow-depth-lg"
              style={{
                top: "1.5rem",
                right: "-1rem",
                zIndex: 2,
                backgroundColor: "var(--color-gold)",
                padding: "1rem 1.25rem",
              }}
            >
              <span
                className="block leading-none mb-0.5"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.4rem",
                  fontWeight: 700,
                  color: "var(--color-navy)",
                }}
              >
                500+
              </span>
              <span
                className="font-cinzel text-[8px] tracking-[0.15em] uppercase"
                style={{ color: "rgba(15,23,42,0.65)" }}
              >
                Transactions
              </span>
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <p
              className={`font-cinzel text-[9px] tracking-[0.3em] uppercase mb-4 ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{
                color: "var(--color-gold)",
                animationDelay: "0.1s",
                animationFillMode: "both",
              }}
            >
              Our Story
            </p>

            <h2
              className={`mb-5 ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                fontWeight: 700,
                lineHeight: 1.2,
                color: "var(--color-navy)",
                animationDelay: "0.15s",
                animationFillMode: "both",
              }}
            >
              Advisory-First.{" "}
              <em
                style={{ color: "var(--color-gold-dark)", fontStyle: "italic" }}
              >
                Always.
              </em>
            </h2>

            <div
              className={`gold-divider mb-6 ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{ animationDelay: "0.2s", animationFillMode: "both" }}
            />

            <p
              className={`font-inter text-sm leading-[1.9] mb-5 ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(15,23,42,0.6)",
                animationDelay: "0.25s",
                animationFillMode: "both",
              }}
            >
              Sahejrao Realtors was founded on a singular conviction: that
              commercial real estate decisions deserve the same rigour as
              capital allocation. For over two decades, we have guided
              corporations, family offices, and institutional investors to their
              most consequential commercial property decisions in Mumbai.
            </p>

            <p
              className={`font-inter text-sm leading-[1.9] mb-8 ${isVisible ? "fade-up" : "opacity-0"}`}
              style={{
                fontFamily: "var(--font-body)",
                color: "rgba(15,23,42,0.6)",
                animationDelay: "0.3s",
                animationFillMode: "both",
              }}
            >
              We do not simply list properties — we advise on micro-market
              dynamics, negotiate lease structures that protect your interests,
              and stay with you through the entire transaction lifecycle. Our
              fee is tied to your success.
            </p>

            {/* Key differentiators — staggered Framer Motion reveal */}
            <div className="space-y-4 mb-8">
              {BULLET_POINTS.map((point, i) => (
                <motion.div
                  key={point}
                  className="flex gap-3 items-start"
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.1,
                    ease: [0.2, 0, 0.3, 1],
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: "var(--color-gold)" }}
                  />
                  <span
                    className="font-inter text-sm leading-[1.7]"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: "rgba(15,23,42,0.65)",
                    }}
                  >
                    {point}
                  </span>
                </motion.div>
              ))}
            </div>

            <motion.div
              className="flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.35 }}
            >
              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="btn-gold animate-shine"
                data-ocid="about.consultation_cta"
              >
                Begin Your Advisory
              </button>
              <a
                href="tel:+919876543210"
                className="btn-gold-outline"
                data-ocid="about.phone_cta"
              >
                +91 98765 43210
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
