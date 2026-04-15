import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitLead } from "../hooks/useQueries";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import type { InquiryForm } from "../types";

const PURPOSES = [
  { value: "", label: "Select your requirement" },
  { value: "Buy", label: "Purchase a Commercial Property" },
  { value: "Lease", label: "Lease Office / Retail Space" },
  { value: "Investment Advisory", label: "Investment Advisory" },
] as const;

const BUDGETS = [
  "Under ₹5 Cr",
  "₹5–15 Cr",
  "₹15–30 Cr",
  "₹30–75 Cr",
  "₹75 Cr+",
  "Prefer to Discuss",
];

const EMPTY_FORM: InquiryForm = {
  name: "",
  phone: "",
  email: "",
  requirement: "",
  budget: "",
  purpose: "",
};

export function LeadFormSection() {
  const { ref, isVisible } = useScrollAnimation({ threshold: 0.1 });
  const [form, setForm] = useState<InquiryForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<
    Partial<Record<keyof InquiryForm, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const mutation = useSubmitLead();

  const validate = (): boolean => {
    const next: Partial<Record<keyof InquiryForm, string>> = {};
    if (!form.name.trim()) next.name = "Please provide your name";
    if (!form.phone.trim() || !/^\+?[\d\s-]{8,}$/.test(form.phone.trim())) {
      next.phone = "Please provide a valid phone number";
    }
    if (!form.purpose) next.purpose = "Please select your requirement type";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const requirement = `${form.purpose ? `[${form.purpose}] ` : ""}${form.requirement}${form.budget ? ` | Budget: ${form.budget}` : ""}${form.email ? ` | Email: ${form.email}` : ""}`;
    mutation.mutate(
      { name: form.name, phone: form.phone, requirement },
      {
        onSuccess: () => {
          setSubmitted(true);
          setForm(EMPTY_FORM);
        },
        onError: (err: Error) => {
          toast.error(
            err.message ||
              "Submission failed. Please try WhatsApp or call directly.",
          );
        },
      },
    );
  };

  const update =
    (field: keyof InquiryForm) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    };

  const inputBase = (field: keyof InquiryForm) =>
    `w-full font-inter text-sm px-4 py-3 bg-transparent focus:outline-none transition-fast relative z-10 ${
      errors[field]
        ? "border border-red-400"
        : "border border-[rgba(255,255,255,0.15)] focus:border-transparent"
    }`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden section-padding"
      data-ocid="lead_form.section"
    >
      {/* Full-bleed background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=60&auto=format&fit=crop"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {/* Deep navy overlay at 0.88 opacity */}
        <div
          className="absolute inset-0"
          style={{ backgroundColor: "rgba(15,23,42,0.88)" }}
        />
        {/* Subtle gradient mesh on top */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(197,162,83,0.06) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Decorative floating gold circles */}
      <div
        className="absolute top-12 left-10 rounded-full pointer-events-none animate-float"
        style={{
          width: 200,
          height: 200,
          background:
            "radial-gradient(circle, rgba(197,162,83,0.08) 0%, transparent 70%)",
          border: "1px solid rgba(197,162,83,0.06)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-12 right-10 rounded-full pointer-events-none animate-float"
        style={{
          width: 120,
          height: 120,
          background:
            "radial-gradient(circle, rgba(197,162,83,0.1) 0%, transparent 70%)",
          border: "1px solid rgba(197,162,83,0.08)",
          animationDelay: "1.5s",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Context */}
          <div ref={ref}>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5 }}
              className="font-cinzel text-[9px] tracking-[0.3em] uppercase mb-4"
              style={{ color: "var(--color-gold)" }}
            >
              Begin Your Advisory
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="font-cinzel mb-5"
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                color: "var(--color-cream)",
                fontWeight: 600,
                lineHeight: 1.25,
                letterSpacing: "0.03em",
              }}
            >
              Let's Find Your{" "}
              <em
                style={{
                  fontStyle: "italic",
                  color: "var(--color-gold)",
                  fontWeight: 500,
                }}
              >
                Ideal Space
              </em>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={
                isVisible
                  ? { opacity: 1, scaleX: 1 }
                  : { opacity: 0, scaleX: 0 }
              }
              transition={{ duration: 0.4, delay: 0.18 }}
              className="gold-divider mb-6 origin-left"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="font-inter text-sm leading-[1.9] mb-8"
              style={{ color: "rgba(245,245,245,0.6)" }}
            >
              Share your requirement and one of our senior advisors will contact
              you within 2 business hours — with relevant listings, market
              context, and no sales pressure.
            </motion.p>

            {/* Contact methods */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="space-y-4"
            >
              {[
                {
                  label: "Phone",
                  value: "+91 98765 43210",
                  href: "tel:+919876543210",
                  ocid: "lead_form.phone_link",
                },
                {
                  label: "Email",
                  value: "info@sahejraorealtors.com",
                  href: "mailto:info@sahejraorealtors.com",
                  ocid: "lead_form.email_link",
                },
                {
                  label: "Office",
                  value: "Goregaon East, Mumbai — 400 063",
                  href: undefined,
                  ocid: undefined,
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-4">
                  <span
                    className="font-cinzel text-[9px] tracking-[0.2em] uppercase w-14 pt-0.5"
                    style={{ color: "var(--color-gold)" }}
                  >
                    {item.label}
                  </span>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="font-inter text-sm transition-fast"
                      style={{ color: "rgba(245,245,245,0.75)" }}
                      data-ocid={item.ocid}
                    >
                      {item.value}
                    </a>
                  ) : (
                    <span
                      className="font-inter text-sm"
                      style={{ color: "rgba(245,245,245,0.65)" }}
                    >
                      {item.value}
                    </span>
                  )}
                </div>
              ))}
            </motion.div>

            {/* WhatsApp direct CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="mt-8"
            >
              <a
                href="https://wa.me/919876543210?text=Hello%2C%20I%20would%20like%20to%20discuss%20a%20commercial%20property%20requirement%20in%20Mumbai."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-4 border transition-smooth hover:scale-[1.02]"
                style={{
                  borderColor: "rgba(197,162,83,0.35)",
                  backgroundColor: "rgba(197,162,83,0.07)",
                }}
                data-ocid="lead_form.whatsapp_cta"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  style={{ color: "var(--color-gold)" }}
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <div>
                  <span
                    className="font-cinzel text-xs font-semibold block tracking-wide"
                    style={{ color: "var(--color-cream)" }}
                  >
                    Message us on WhatsApp
                  </span>
                  <span
                    className="font-inter text-[10px]"
                    style={{ color: "rgba(245,245,245,0.45)" }}
                  >
                    Typically responds within 30 minutes
                  </span>
                </div>
              </a>
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="border shadow-depth-lg"
            style={{
              borderColor: "rgba(197,162,83,0.15)",
              backgroundColor: "rgba(15,23,42,0.75)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
            }}
            data-ocid="lead_form.form_container"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="text-center py-16 px-8"
                  data-ocid="lead_form.success_state"
                >
                  {/* Pulsing gold ring */}
                  <div className="relative w-20 h-20 mx-auto mb-8">
                    <motion.div
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: "rgba(197,162,83,0.4)" }}
                      animate={{ scale: [1, 1.25, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                      }}
                    />
                    <motion.div
                      className="absolute inset-0 rounded-full border-2"
                      style={{ borderColor: "rgba(197,162,83,0.25)" }}
                      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{
                        duration: 2,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: "easeInOut",
                        delay: 0.3,
                      }}
                    />
                    <div
                      className="relative w-full h-full rounded-full border flex items-center justify-center"
                      style={{
                        borderColor: "var(--color-gold)",
                        backgroundColor: "rgba(197,162,83,0.08)",
                      }}
                    >
                      <span
                        className="font-cinzel text-2xl"
                        style={{ color: "var(--color-gold)" }}
                      >
                        ✓
                      </span>
                    </div>
                  </div>
                  <h3
                    className="font-cinzel font-bold text-lg tracking-wide mb-3"
                    style={{ color: "var(--color-cream)" }}
                  >
                    Enquiry Received
                  </h3>
                  <p
                    className="font-inter text-sm leading-relaxed mb-6"
                    style={{ color: "rgba(245,245,245,0.6)" }}
                  >
                    Your requirement has been submitted. A senior advisor will
                    contact you within 2 business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn-gold-outline"
                    style={{
                      color: "var(--color-gold)",
                      borderColor: "var(--color-gold)",
                    }}
                    data-ocid="lead_form.submit_another"
                  >
                    Submit Another Enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  noValidate
                  className="p-8"
                  data-ocid="lead_form.form"
                >
                  <h3
                    className="font-cinzel font-bold text-base tracking-wide mb-6"
                    style={{ color: "var(--color-cream)" }}
                  >
                    Request an Advisory Consultation
                  </h3>

                  <div className="space-y-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="lf-name"
                        className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                        style={{ color: "rgba(245,245,245,0.55)" }}
                      >
                        Full Name *
                      </label>
                      <FieldWrapper
                        focused={focusedField === "name"}
                        hasError={!!errors.name}
                      >
                        <input
                          id="lf-name"
                          type="text"
                          value={form.name}
                          onChange={update("name")}
                          onFocus={() => setFocusedField("name")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Your full name"
                          className={inputBase("name")}
                          style={{ color: "var(--color-cream)" }}
                          data-ocid="lead_form.name_input"
                        />
                        <FocusUnderline active={focusedField === "name"} />
                      </FieldWrapper>
                      {errors.name && (
                        <p
                          className="font-inter text-xs mt-1 text-red-400"
                          data-ocid="lead_form.name_field_error"
                        >
                          {errors.name}
                        </p>
                      )}
                    </div>

                    {/* Phone + Email row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="lf-phone"
                          className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                          style={{ color: "rgba(245,245,245,0.55)" }}
                        >
                          Phone *
                        </label>
                        <FieldWrapper
                          focused={focusedField === "phone"}
                          hasError={!!errors.phone}
                        >
                          <input
                            id="lf-phone"
                            type="tel"
                            value={form.phone}
                            onChange={update("phone")}
                            onFocus={() => setFocusedField("phone")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="+91 XXXXX XXXXX"
                            className={inputBase("phone")}
                            style={{ color: "var(--color-cream)" }}
                            data-ocid="lead_form.phone_input"
                          />
                          <FocusUnderline active={focusedField === "phone"} />
                        </FieldWrapper>
                        {errors.phone && (
                          <p
                            className="font-inter text-xs mt-1 text-red-400"
                            data-ocid="lead_form.phone_field_error"
                          >
                            {errors.phone}
                          </p>
                        )}
                      </div>
                      <div>
                        <label
                          htmlFor="lf-email"
                          className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                          style={{ color: "rgba(245,245,245,0.55)" }}
                        >
                          Email
                        </label>
                        <FieldWrapper
                          focused={focusedField === "email"}
                          hasError={false}
                        >
                          <input
                            id="lf-email"
                            type="email"
                            value={form.email}
                            onChange={update("email")}
                            onFocus={() => setFocusedField("email")}
                            onBlur={() => setFocusedField(null)}
                            placeholder="your@company.com"
                            className={inputBase("email")}
                            style={{ color: "var(--color-cream)" }}
                            data-ocid="lead_form.email_input"
                          />
                          <FocusUnderline active={focusedField === "email"} />
                        </FieldWrapper>
                      </div>
                    </div>

                    {/* Purpose */}
                    <div>
                      <label
                        htmlFor="lf-purpose"
                        className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                        style={{ color: "rgba(245,245,245,0.55)" }}
                      >
                        Requirement Type *
                      </label>
                      <FieldWrapper
                        focused={focusedField === "purpose"}
                        hasError={!!errors.purpose}
                      >
                        <select
                          id="lf-purpose"
                          value={form.purpose}
                          onChange={update("purpose")}
                          onFocus={() => setFocusedField("purpose")}
                          onBlur={() => setFocusedField(null)}
                          className={`${inputBase("purpose")} appearance-none`}
                          style={{
                            color: form.purpose
                              ? "var(--color-cream)"
                              : "rgba(245,245,245,0.4)",
                          }}
                          data-ocid="lead_form.purpose_select"
                        >
                          {PURPOSES.map((p) => (
                            <option
                              key={p.value}
                              value={p.value}
                              style={{
                                backgroundColor: "var(--color-navy)",
                                color: "var(--color-cream)",
                              }}
                            >
                              {p.label}
                            </option>
                          ))}
                        </select>
                        <FocusUnderline active={focusedField === "purpose"} />
                      </FieldWrapper>
                      {errors.purpose && (
                        <p
                          className="font-inter text-xs mt-1 text-red-400"
                          data-ocid="lead_form.purpose_field_error"
                        >
                          {errors.purpose}
                        </p>
                      )}
                    </div>

                    {/* Budget */}
                    <div>
                      <label
                        htmlFor="lf-budget"
                        className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                        style={{ color: "rgba(245,245,245,0.55)" }}
                      >
                        Budget Range
                      </label>
                      <FieldWrapper
                        focused={focusedField === "budget"}
                        hasError={false}
                      >
                        <select
                          id="lf-budget"
                          value={form.budget}
                          onChange={update("budget")}
                          onFocus={() => setFocusedField("budget")}
                          onBlur={() => setFocusedField(null)}
                          className={`${inputBase("budget")} appearance-none`}
                          style={{
                            color: form.budget
                              ? "var(--color-cream)"
                              : "rgba(245,245,245,0.4)",
                          }}
                          data-ocid="lead_form.budget_select"
                        >
                          <option
                            value=""
                            style={{
                              backgroundColor: "var(--color-navy)",
                              color: "var(--color-cream)",
                            }}
                          >
                            Select budget range
                          </option>
                          {BUDGETS.map((b) => (
                            <option
                              key={b}
                              value={b}
                              style={{
                                backgroundColor: "var(--color-navy)",
                                color: "var(--color-cream)",
                              }}
                            >
                              {b}
                            </option>
                          ))}
                        </select>
                        <FocusUnderline active={focusedField === "budget"} />
                      </FieldWrapper>
                    </div>

                    {/* Requirement */}
                    <div>
                      <label
                        htmlFor="lf-requirement"
                        className="font-cinzel text-[9px] tracking-[0.2em] uppercase block mb-2"
                        style={{ color: "rgba(245,245,245,0.55)" }}
                      >
                        Describe Your Requirement
                      </label>
                      <FieldWrapper
                        focused={focusedField === "requirement"}
                        hasError={false}
                      >
                        <textarea
                          id="lf-requirement"
                          value={form.requirement}
                          onChange={update("requirement")}
                          onFocus={() => setFocusedField("requirement")}
                          onBlur={() => setFocusedField(null)}
                          placeholder="Location preference, size, timeline, any specific requirements..."
                          rows={3}
                          className={`${inputBase("requirement")} resize-none`}
                          style={{ color: "var(--color-cream)" }}
                          data-ocid="lead_form.requirement_textarea"
                        />
                        <FocusUnderline
                          active={focusedField === "requirement"}
                        />
                      </FieldWrapper>
                    </div>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={mutation.isPending}
                      className="btn-gold animate-shine w-full justify-center disabled:opacity-60"
                      data-ocid="lead_form.submit_button"
                    >
                      {mutation.isPending ? (
                        <span data-ocid="lead_form.loading_state">
                          Submitting...
                        </span>
                      ) : (
                        "Request Advisory Consultation"
                      )}
                    </button>

                    <p
                      className="font-inter text-[10px] text-center"
                      style={{ color: "rgba(245,245,245,0.3)" }}
                    >
                      Confidential. No unsolicited marketing. Response within 2
                      business hours.
                    </p>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// Sub-components for field focus micro-animation
interface FieldWrapperProps {
  children: React.ReactNode;
  focused: boolean;
  hasError: boolean;
}

function FieldWrapper({ children, focused, hasError }: FieldWrapperProps) {
  return (
    <div
      className="relative"
      style={{
        border: hasError
          ? "1px solid rgba(248,113,113,0.7)"
          : focused
            ? "1px solid rgba(197,162,83,0.6)"
            : "1px solid rgba(255,255,255,0.12)",
        backgroundColor: "rgba(255,255,255,0.04)",
        transition: "border-color 0.25s ease",
      }}
    >
      {children}
    </div>
  );
}

interface FocusUnderlineProps {
  active: boolean;
}

function FocusUnderline({ active }: FocusUnderlineProps) {
  return (
    <div
      className="absolute bottom-0 left-0 h-[2px] pointer-events-none"
      style={{
        background:
          "linear-gradient(90deg, var(--color-gold), var(--color-gold-dark))",
        clipPath: active ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)",
        transition: "clip-path 0.3s ease",
        width: "100%",
      }}
    />
  );
}
