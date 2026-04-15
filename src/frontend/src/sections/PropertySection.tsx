import { useCallback, useRef, useState } from "react";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import type { Property, SearchFilters } from "../types";

const PROPERTIES: Property[] = [
  {
    id: "1",
    title: "Grade A Office — BKC",
    location: "Bandra Kurla Complex, Mumbai",
    price: "₹9,143/sq ft",
    pricePerSqft: "₹9,143",
    type: "Office",
    purpose: "Buy",
    sqft: 4000,
    tag: "Grade A",
    description:
      "Premium Grade A office floor in Mumbai's premier business district. LEED-certified, metro connectivity, 24×7 security, and dedicated parking. Ideal for corporate headquarters and financial institutions.",
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop",
    status: "Available",
    floor: "11th Floor",
    yield: "7.2%",
    budgetRange: "5-10cr",
  },
  {
    id: "2",
    title: "Premium Retail — Andheri West",
    location: "Andheri West, Mumbai",
    price: "₹7,500/sq ft",
    pricePerSqft: "₹7,500",
    type: "Retail",
    purpose: "Buy",
    sqft: 2000,
    tag: "Premium Retail",
    description:
      "High-footfall ground-floor retail in Andheri's most dynamic commercial corridor, adjacent to major hospitality, F&B, and luxury retail infrastructure.",
    image:
      "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80&auto=format&fit=crop",
    status: "Limited",
    yield: "5.8%",
    budgetRange: "under-5cr",
  },
  {
    id: "3",
    title: "Commercial Tower — Lower Parel",
    location: "Lower Parel, Mumbai",
    price: "₹9,000/sq ft",
    pricePerSqft: "₹9,000",
    type: "Showroom",
    purpose: "Buy",
    sqft: 3500,
    tag: "BKC Prime",
    description:
      "Flagship showroom space in Mumbai's premier commercial corridor. Exceptional visibility, LEED-certified building, and direct access to Mumbai's top financial and corporate decision-makers.",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80&auto=format&fit=crop",
    status: "Available",
    floor: "Ground Floor",
    yield: "6.5%",
    budgetRange: "5-10cr",
  },
];

const LOCATIONS = [
  "All Locations",
  "BKC",
  "Andheri East",
  "Andheri West",
  "Bandra West",
  "Lower Parel",
  "Goregaon",
  "Powai",
];
const BUDGETS = [
  { label: "Any Budget", value: "" },
  { label: "Under ₹5 Cr", value: "under-5cr" },
  { label: "₹5–10 Cr", value: "5-10cr" },
  { label: "Above ₹10 Cr", value: "above-10cr" },
];
const TYPES = ["All", "Office", "Retail", "Showroom", "Co-working"] as const;

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  Available: { bg: "rgba(34,197,94,0.1)", text: "#16a34a" },
  Limited: { bg: "rgba(197,162,83,0.12)", text: "var(--color-gold-dark)" },
  "Under Offer": { bg: "rgba(239,68,68,0.08)", text: "#dc2626" },
};

function PropertyCard({
  property,
  index,
}: { property: Property; index: number }) {
  const statusStyle = STATUS_COLORS[property.status] ?? STATUS_COLORS.Available;
  const cardRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 6;
    const rotateX = -((e.clientY - centerY) / (rect.height / 2)) * 6;
    setTilt({ x: rotateX, y: rotateY });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  }, []);

  return (
    <article
      ref={cardRef}
      className="property-card group"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) ${isHovered ? "translateY(-4px)" : ""}`,
        transition: isHovered
          ? "transform 0.1s ease-out, box-shadow 0.35s ease, border-color 0.35s ease"
          : "transform 0.45s cubic-bezier(0.2,0,0.3,1), box-shadow 0.35s ease, border-color 0.35s ease",
        boxShadow: isHovered
          ? "0 20px 48px rgba(15,23,42,0.16), 0 0 0 1px rgba(197,162,83,0.4)"
          : "var(--shadow-depth-2)",
        borderColor: isHovered ? "var(--color-gold)" : "#e8e4dc",
      }}
      data-ocid={`properties.card.${index + 1}`}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-all duration-700 group-hover:scale-107"
          style={{
            transform: isHovered ? "scale(1.07)" : "scale(1)",
            transition: "transform 0.7s cubic-bezier(0.2,0,0.3,1)",
          }}
          loading="lazy"
        />

        {/* Dark gradient base */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(0deg, rgba(15,23,42,0.55) 0%, rgba(15,23,42,0.1) 45%, transparent 70%)",
          }}
        />

        {/* Gold gradient overlay — grows taller on hover */}
        <div
          className="absolute bottom-0 left-0 right-0 pointer-events-none"
          style={{
            height: isHovered ? "70%" : "40%",
            background:
              "linear-gradient(0deg, rgba(197,162,83,0.22) 0%, transparent 100%)",
            transition: "height 0.45s cubic-bezier(0.2,0,0.3,1)",
          }}
        />

        {/* Tag */}
        <div
          className="absolute top-4 left-4 px-3 py-1"
          style={{
            backgroundColor: "var(--color-navy)",
            color: "var(--color-gold)",
          }}
        >
          <span className="font-cinzel text-[9px] font-semibold tracking-[0.15em] uppercase">
            {property.tag}
          </span>
        </div>

        {/* Purpose badge */}
        <div
          className="absolute top-4 right-4 px-3 py-1"
          style={{ backgroundColor: "rgba(255,255,255,0.92)" }}
        >
          <span
            className="font-cinzel text-[9px] font-semibold tracking-[0.12em] uppercase"
            style={{ color: "var(--color-navy)" }}
          >
            {property.purpose}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="font-cinzel font-semibold text-sm leading-snug tracking-wide"
            style={{ color: "var(--color-navy)" }}
          >
            {property.title}
          </h3>
        </div>
        <p
          className="font-inter text-xs mb-4"
          style={{ color: "rgba(15,23,42,0.5)" }}
        >
          {property.location}
        </p>

        {/* Stats row */}
        <div
          className="flex items-center gap-4 mb-4 pb-4 border-b"
          style={{ borderColor: "#f0ede8" }}
        >
          <div>
            <span
              className="font-cinzel text-xs font-bold block"
              style={{ color: "var(--color-gold)" }}
            >
              {property.price}
            </span>
            <span
              className="font-inter text-[10px]"
              style={{ color: "rgba(15,23,42,0.4)" }}
            >
              Price/sq ft
            </span>
          </div>
          <div className="w-px h-8" style={{ backgroundColor: "#e8e4dc" }} />
          <div>
            <span
              className="font-cinzel text-xs font-bold block"
              style={{ color: "var(--color-navy)" }}
            >
              {property.sqft.toLocaleString()} sq ft
            </span>
            <span
              className="font-inter text-[10px]"
              style={{ color: "rgba(15,23,42,0.4)" }}
            >
              Carpet Area
            </span>
          </div>
          {property.yield && (
            <>
              <div
                className="w-px h-8"
                style={{ backgroundColor: "#e8e4dc" }}
              />
              <div>
                <span
                  className="font-cinzel text-xs font-bold block"
                  style={{ color: "var(--color-navy)" }}
                >
                  {property.yield}
                </span>
                <span
                  className="font-inter text-[10px]"
                  style={{ color: "rgba(15,23,42,0.4)" }}
                >
                  Est. Yield
                </span>
              </div>
            </>
          )}
        </div>

        {/* Status */}
        <div className="flex items-center justify-between mb-5">
          <span
            className="font-inter text-[10px] font-medium px-2.5 py-1"
            style={{ backgroundColor: statusStyle.bg, color: statusStyle.text }}
          >
            {property.status}
          </span>
          {property.floor && (
            <span
              className="font-inter text-[10px]"
              style={{ color: "rgba(15,23,42,0.45)" }}
            >
              {property.floor}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() =>
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex-1 btn-gold text-center text-[10px] py-2.5"
            data-ocid={`properties.view_details.${index + 1}`}
          >
            View Details
          </button>
          <a
            href={`https://wa.me/919876543210?text=I%20am%20interested%20in%20${encodeURIComponent(property.title)}%20at%20${encodeURIComponent(property.location)}.%20Please%20share%20more%20details.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 border transition-fast"
            style={{
              borderColor: "var(--color-gold)",
              color: "var(--color-gold)",
            }}
            aria-label={`WhatsApp enquiry for ${property.title}`}
            data-ocid={`properties.whatsapp.${index + 1}`}
          >
            <span className="sr-only">WhatsApp enquiry</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
          </a>
        </div>
      </div>
    </article>
  );
}

export function PropertySection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [filters, setFilters] = useState<SearchFilters>({
    purpose: "All",
    location: "",
    budget: "",
    type: "All",
  });

  const filtered = PROPERTIES.filter((p) => {
    if (filters.purpose !== "All" && p.purpose !== filters.purpose)
      return false;
    if (filters.type !== "All" && p.type !== filters.type) return false;
    if (
      filters.location &&
      filters.location !== "All Locations" &&
      !p.location.toLowerCase().includes(filters.location.toLowerCase())
    )
      return false;
    if (filters.budget && p.budgetRange !== filters.budget) return false;
    return true;
  });

  return (
    <section
      id="properties"
      className="section-padding"
      style={{ backgroundColor: "var(--color-cream)" }}
      data-ocid="properties.section"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div ref={ref} className="text-center mb-14">
          <p
            className={`font-cinzel text-[9px] tracking-[0.3em] uppercase mb-4 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{ color: "var(--color-gold)", animationFillMode: "both" }}
          >
            Curated Listings
          </p>
          <h2
            className={`font-cinzel font-bold tracking-wide mb-4 ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              fontFamily: "var(--font-display)",
              fontStyle: "italic",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "var(--color-navy)",
              lineHeight: 1.1,
              animationDelay: "0.1s",
              animationFillMode: "both",
            }}
          >
            Premier Property Listings
          </h2>
          <div className="gold-divider mx-auto mb-4" />
          <p
            className={`font-inter text-sm leading-relaxed max-w-xl mx-auto ${isVisible ? "fade-up" : "opacity-0"}`}
            style={{
              color: "rgba(15,23,42,0.55)",
              animationDelay: "0.2s",
              animationFillMode: "both",
            }}
          >
            Every property in our portfolio is personally vetted — verifying
            title, infrastructure quality, and investment fundamentals before it
            reaches you.
          </p>
        </div>

        {/* Search Bar */}
        <div
          className={`p-6 border mb-12 ${isVisible ? "fade-up" : "opacity-0"}`}
          style={{
            backgroundColor: "white",
            borderColor: "#e8e4dc",
            animationDelay: "0.25s",
            animationFillMode: "both",
            boxShadow: "var(--shadow-depth-2)",
          }}
          data-ocid="properties.search_bar"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="filter-purpose"
                className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                style={{ color: "rgba(15,23,42,0.5)" }}
              >
                Purpose
              </label>
              <select
                id="filter-purpose"
                value={filters.purpose}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    purpose: e.target.value as SearchFilters["purpose"],
                  })
                }
                className="w-full font-inter text-xs px-3 py-2.5 border bg-transparent focus:outline-none"
                style={{ borderColor: "#ddd8d0", color: "var(--color-navy)" }}
                data-ocid="properties.purpose_select"
              >
                <option value="All">Buy or Lease</option>
                <option value="Buy">Buy</option>
                <option value="Lease">Lease</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="filter-location"
                className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                style={{ color: "rgba(15,23,42,0.5)" }}
              >
                Location
              </label>
              <select
                id="filter-location"
                value={filters.location}
                onChange={(e) =>
                  setFilters({ ...filters, location: e.target.value })
                }
                className="w-full font-inter text-xs px-3 py-2.5 border bg-transparent focus:outline-none"
                style={{ borderColor: "#ddd8d0", color: "var(--color-navy)" }}
                data-ocid="properties.location_select"
              >
                {LOCATIONS.map((l) => (
                  <option key={l} value={l === "All Locations" ? "" : l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="filter-budget"
                className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                style={{ color: "rgba(15,23,42,0.5)" }}
              >
                Budget
              </label>
              <select
                id="filter-budget"
                value={filters.budget}
                onChange={(e) =>
                  setFilters({ ...filters, budget: e.target.value })
                }
                className="w-full font-inter text-xs px-3 py-2.5 border bg-transparent focus:outline-none"
                style={{ borderColor: "#ddd8d0", color: "var(--color-navy)" }}
                data-ocid="properties.budget_select"
              >
                {BUDGETS.map((b) => (
                  <option key={b.value} value={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="filter-type"
                className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                style={{ color: "rgba(15,23,42,0.5)" }}
              >
                Property Type
              </label>
              <select
                id="filter-type"
                value={filters.type}
                onChange={(e) =>
                  setFilters({
                    ...filters,
                    type: e.target.value as SearchFilters["type"],
                  })
                }
                className="w-full font-inter text-xs px-3 py-2.5 border bg-transparent focus:outline-none"
                style={{ borderColor: "#ddd8d0", color: "var(--color-navy)" }}
                data-ocid="properties.type_select"
              >
                {TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t === "All" ? "All Types" : t}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <span
              className="font-inter text-xs"
              style={{ color: "rgba(15,23,42,0.45)" }}
            >
              {filtered.length} propert{filtered.length === 1 ? "y" : "ies"}{" "}
              found
            </span>
            <button
              type="button"
              onClick={() =>
                setFilters({
                  purpose: "All",
                  location: "",
                  budget: "",
                  type: "All",
                })
              }
              className="font-cinzel text-[9px] tracking-[0.15em] uppercase transition-fast"
              style={{ color: "var(--color-gold)" }}
              data-ocid="properties.clear_filters"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Property Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div
            className="text-center py-16 border"
            style={{ borderColor: "#e8e4dc", backgroundColor: "white" }}
            data-ocid="properties.empty_state"
          >
            <p
              className="font-cinzel text-sm font-semibold mb-2"
              style={{ color: "var(--color-navy)" }}
            >
              No properties match your current filters
            </p>
            <p
              className="font-inter text-xs mb-6"
              style={{ color: "rgba(15,23,42,0.5)" }}
            >
              Our advisors can source off-market properties tailored to your
              exact requirements.
            </p>
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="btn-gold"
              data-ocid="properties.contact_cta"
            >
              Speak to an Advisor
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
