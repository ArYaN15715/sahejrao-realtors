import { motion, useInView } from "motion/react";
import { useRef } from "react";
import type { Testimonial } from "../types";

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote:
      "Sahejrao Realtors brought a level of rigour to our BKC office expansion that I've rarely seen in this industry. Their analysis of lease escalation structures saved us over ₹2 Cr across a 9-year term. They think like investors, not agents.",
    author: "Rajesh Mehta",
    title: "Chief Financial Officer",
    company: "Meridian Capital Advisors",
  },
  {
    id: "2",
    quote:
      "When we were evaluating Andheri for our second India HQ, Sahejrao's ground-level market intelligence was decisive. They gave us access to a floor that had never been listed publicly. The transaction closed in three weeks.",
    author: "Priya Nambiar",
    title: "Head of Real Estate & Facilities",
    company: "IndiaSoft Technologies",
  },
  {
    id: "3",
    quote:
      "As a family office building a commercial portfolio in Mumbai, we needed an advisor who understood both yield optimisation and capital preservation. Sahejrao's portfolio review restructured our entire commercial exposure. Outstanding.",
    author: "Vikram Deshpande",
    title: "Principal",
    company: "Deshpande Family Office",
  },
];

const INITIALS = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((n) => n[0])
    .join("");

const SLIDE_DIRS = [-80, 0, 80] as const;

function StarRating() {
  return (
    <div className="flex items-center gap-1 mb-5" aria-label="5 star rating">
      {(["s1", "s2", "s3", "s4", "s5"] as const).map((k) => (
        <svg
          key={k}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 1L8.545 5.09H13L9.582 7.59L10.91 12L7 9.273L3.09 12L4.418 7.59L1 5.09H5.455L7 1Z"
            fill="var(--color-gold)"
          />
        </svg>
      ))}
    </div>
  );
}

function Avatar({ name }: { name: string }) {
  return (
    <div
      className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 shadow-depth-lg"
      style={{
        background:
          "linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)",
      }}
      aria-hidden="true"
    >
      <span
        className="font-cinzel font-bold text-xs"
        style={{ color: "white", letterSpacing: "0.05em" }}
      >
        {INITIALS(name)}
      </span>
    </div>
  );
}

function TestimonialCard({
  t,
  index,
}: {
  t: Testimonial;
  index: number;
}) {
  const xDir = SLIDE_DIRS[index] ?? 0;

  return (
    <motion.blockquote
      initial={{ opacity: 0, x: xDir }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.15,
        ease: [0.2, 0, 0.3, 1],
      }}
      className="relative flex flex-col p-8 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.025) 100%)",
        border: "1px solid rgba(197,162,83,0.18)",
        backdropFilter: "blur(6px)",
      }}
      data-ocid={`testimonials.card.${index + 1}`}
    >
      {/* Corner accent */}
      <div
        className="absolute top-0 left-0 w-12 h-12 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(197,162,83,0.15) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Giant opening quote */}
      <span
        className="font-cinzel absolute -top-2 left-5 leading-none select-none pointer-events-none"
        style={{
          fontSize: "clamp(5rem, 10vw, 8rem)",
          color: "rgba(197,162,83,0.18)",
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        "
      </span>

      <div className="relative z-10 flex flex-col flex-1">
        <StarRating />

        <p
          className="font-inter text-sm leading-[1.9] mb-7 flex-1"
          style={{ color: "rgba(245,245,245,0.76)" }}
        >
          {t.quote}
        </p>

        <footer className="flex items-center gap-3">
          <Avatar name={t.author} />
          <div className="min-w-0">
            <cite
              className="font-cinzel text-xs font-semibold tracking-wide not-italic block truncate"
              style={{ color: "var(--color-cream)" }}
            >
              {t.author}
            </cite>
            <span
              className="font-inter text-[10px] block truncate"
              style={{ color: "rgba(245,245,245,0.4)" }}
            >
              {t.title}, {t.company}
            </span>
          </div>
        </footer>
      </div>
    </motion.blockquote>
  );
}

export function TestimonialsSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true });

  return (
    <section
      id="testimonials"
      className="section-padding relative overflow-hidden"
      data-ocid="testimonials.section"
    >
      {/* Background image with very high overlay */}
      <div className="absolute inset-0" aria-hidden="true">
        <img
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1920&q=60&auto=format&fit=crop"
          alt=""
          className="w-full h-full object-cover"
          loading="lazy"
          decoding="async"
        />
        {/* Navy overlay at 0.92 opacity — barely visible, adds pure texture */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(15,23,42,0.93)" }}
        />
        {/* Dot pattern on top of overlay */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(197,162,83,0.08) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      {/* Top gold line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="font-cinzel text-[9px] tracking-[0.32em] uppercase mb-4"
            style={{ color: "var(--color-gold)" }}
          >
            Client Voices
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="font-cinzel font-bold tracking-wide mb-2"
            style={{
              fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)",
              color: "var(--color-cream)",
            }}
          >
            Trusted by{" "}
            <em style={{ fontStyle: "italic", color: "var(--color-gold)" }}>
              Leaders
            </em>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={headerInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-inter text-xs tracking-wide mb-5"
            style={{ color: "rgba(245,245,245,0.35)" }}
          >
            Outcomes that speak louder than promises
          </motion.p>
          <div className="gold-divider mx-auto" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <TestimonialCard key={t.id} t={t} index={i} />
          ))}
        </div>

        {/* Bottom decorative gold line — clip-path reveal from center */}
        <div ref={lineRef} className="mt-16 flex justify-center">
          <motion.div
            initial={{ clipPath: "inset(0 50% 0 50%)" }}
            animate={lineInView ? { clipPath: "inset(0 0% 0 0%)" } : {}}
            transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
            style={{
              height: "1px",
              width: "100%",
              maxWidth: "480px",
              background:
                "linear-gradient(90deg, transparent, var(--color-gold), transparent)",
            }}
            aria-hidden="true"
          />
        </div>
      </div>
    </section>
  );
}
