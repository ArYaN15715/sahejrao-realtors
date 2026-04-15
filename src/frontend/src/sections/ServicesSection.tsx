import { Briefcase, Building2, Key, TrendingUp } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";

const SERVICES = [
  {
    id: "buying",
    num: "01",
    Icon: Building2,
    title: "Commercial Acquisition",
    description:
      "End-to-end advisory for purchasing Grade A offices, commercial floors, and investment-grade assets. We identify, negotiate, and de-risk every acquisition on your behalf.",
    cta: "Explore Buying",
  },
  {
    id: "leasing",
    num: "02",
    Icon: Key,
    title: "Office Leasing",
    description:
      "Lease structuring that protects your operational continuity — from market scanning and shortlisting to rent escalation negotiation and handover documentation.",
    cta: "Explore Leasing",
  },
  {
    id: "investment",
    num: "03",
    Icon: TrendingUp,
    title: "Investment Advisory",
    description:
      "Yield analysis, micro-market benchmarking, and portfolio entry strategy for HNIs, family offices, and institutional investors seeking commercial real estate exposure in Mumbai.",
    cta: "Discuss Strategy",
  },
  {
    id: "portfolio",
    num: "04",
    Icon: Briefcase,
    title: "Portfolio Consulting",
    description:
      "Audit, rationalise, and optimise your existing commercial real estate holdings. We identify under-performing assets, unlock value, and align your portfolio to your growth ambitions.",
    cta: "Audit My Portfolio",
  },
] as const;

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[number];
  index: number;
}) {
  const { Icon } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.2, 0, 0.3, 1] }}
      className="group relative overflow-hidden cursor-default"
      style={{
        background:
          "linear-gradient(160deg, #131f35 0%, #0f172a 60%, #0c1525 100%)",
        border: "1px solid rgba(197,162,83,0.12)",
        transition: "border-color 0.4s ease, box-shadow 0.4s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(197,162,83,0.55)";
        (e.currentTarget as HTMLElement).style.boxShadow =
          "0 0 28px rgba(197,162,83,0.12), 0 16px 48px rgba(15,23,42,0.5)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor =
          "rgba(197,162,83,0.12)";
        (e.currentTarget as HTMLElement).style.boxShadow = "none";
      }}
      data-ocid={`services.card.${index + 1}`}
    >
      {/* Hover reveal gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none"
        style={{
          background:
            "linear-gradient(160deg, rgba(197,162,83,0.05) 0%, transparent 60%)",
          transition: "opacity 0.5s ease",
        }}
      />

      {/* Large decorative number */}
      <span
        className="absolute top-4 right-4 font-cinzel font-bold select-none pointer-events-none leading-none"
        style={{
          fontSize: "clamp(4rem, 8vw, 6rem)",
          color: "var(--color-gold)",
          opacity: 0.05,
          transition: "opacity 0.4s ease",
          lineHeight: 1,
        }}
        aria-hidden="true"
        data-num={service.num}
        /* Group-hover opacity increase via inline style can't use group-hover on span, so we use JS */
      >
        {service.num}
      </span>

      {/* Hover number brightener overlay — sibling trick */}
      <div
        className="absolute top-4 right-4 font-cinzel font-bold select-none pointer-events-none leading-none opacity-0 group-hover:opacity-[0.07]"
        style={{
          fontSize: "clamp(4rem, 8vw, 6rem)",
          color: "var(--color-gold)",
          transition: "opacity 0.4s ease",
          lineHeight: 1,
        }}
        aria-hidden="true"
      >
        {service.num}
      </div>

      <div className="relative z-10 p-8 flex flex-col h-full">
        {/* Icon */}
        <div
          className="w-12 h-12 flex items-center justify-center mb-7 flex-shrink-0"
          style={{
            border: "1px solid rgba(197,162,83,0.25)",
            transition: "border-color 0.4s ease, transform 0.4s ease",
          }}
        >
          <Icon
            size={20}
            className="group-hover:-translate-y-1 transition-transform duration-400"
            style={{ color: "var(--color-gold)" }}
            strokeWidth={1.5}
          />
        </div>

        <h3
          className="font-cinzel font-bold text-sm tracking-wide mb-3 leading-snug"
          style={{ color: "var(--color-cream)" }}
        >
          {service.title}
        </h3>
        <p
          className="font-inter text-xs leading-[1.85] mb-7 flex-1"
          style={{ color: "rgba(245,245,245,0.52)" }}
        >
          {service.description}
        </p>

        {/* CTA with animated gold slide line */}
        <div className="relative">
          {/* Bottom gold slide line */}
          <div
            className="absolute -bottom-2 left-0 h-px w-0 group-hover:w-full"
            style={{
              background:
                "linear-gradient(90deg, var(--color-gold), var(--color-gold-dark))",
              transition: "width 0.45s cubic-bezier(0.2,0,0.3,1)",
            }}
          />
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="inline-flex items-center gap-2 font-cinzel text-[9px] tracking-[0.18em] uppercase"
            style={{
              color: "var(--color-gold)",
              transition: "opacity 0.2s ease",
            }}
            data-ocid={`services.cta.${index + 1}`}
          >
            {service.cta}
            <span
              className="inline-block group-hover:translate-x-1"
              style={{ transition: "transform 0.3s ease" }}
            >
              →
            </span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function ServicesSection() {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      id="services"
      className="section-padding relative overflow-hidden"
      style={{ backgroundColor: "var(--color-navy)" }}
      data-ocid="services.section"
    >
      {/* Dot grid texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(197,162,83,0.12) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          opacity: 0.35,
        }}
        aria-hidden="true"
      />

      {/* Ambient gradient orb */}
      <div
        className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(197,162,83,0.06) 0%, transparent 70%)",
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
            Our Capabilities
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="font-cinzel font-bold italic tracking-wide mb-4"
            style={{
              fontSize: "clamp(1.7rem, 3.2vw, 2.6rem)",
              color: "var(--color-cream)",
            }}
          >
            Full-Spectrum Advisory
          </motion.h2>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="gold-divider mx-auto mb-5"
            style={{ transformOrigin: "left center" }}
          />
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={headerInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25, ease: "easeOut" }}
            className="font-inter text-sm max-w-lg mx-auto leading-relaxed"
            style={{ color: "rgba(245,245,245,0.45)" }}
          >
            From acquisition to portfolio optimisation — every service is
            delivered by experienced advisors, not sales teams.
          </motion.p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
