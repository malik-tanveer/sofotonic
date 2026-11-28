import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import SEO from "../components/SEO";
import { BRAND } from "../data/siteData";
import { submitInquiry } from "../lib/cmsService";

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  details?: string;
}

export default function Contact() {
  const [searchParams] = useSearchParams();
  const initialSubject = searchParams.get("subject") || "";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [projectName, setProjectName] = useState("");
  const [budget, setBudget] = useState("");
  const [details, setDetails] = useState(
    initialSubject ? `${initialSubject}\n\n` : ""
  );

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!phone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }
    if (!details.trim() || details.trim().length < 10) {
      nextErrors.details = "Please share a short summary of your project or idea.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");
    setErrorMessage("");

    if (!validate()) return;

    setStatus("sending");

    try {
      await submitInquiry({
        fullName,
        email,
        phone,
        projectName,
        budget,
        details,
      });

      setStatus("success");
      setFullName("");
      setEmail("");
      setPhone("");
      setProjectName("");
      setBudget("");
      setDetails("");
      setErrors({});
    } catch (err: unknown) {
      setStatus("error");
      const detail = err instanceof Error ? err.message : "";
      setErrorMessage(
        detail ||
          `We could not save your inquiry right now. Please email ${BRAND.email} or contact ${BRAND.name} on WhatsApp.`
      );
    }
  };

  return (
    <main id="main-content">
      <SEO
        title="Contact Sofotonic"
        description="Contact Tanveer at Sofotonic in Karachi, Pakistan via email, phone, WhatsApp, or the project inquiry form."
        path="/contact"
      />

      {/* Header */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-20 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Contact
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Let&apos;s build your next digital product
          </h1>
          <p className="mt-4 text-lg text-[#E6F4F6]/85 max-w-2xl">
            Reach out directly to {BRAND.name} via email, phone, or WhatsApp, or share your
            project details using the form below.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          {/* Contact Info & Next Steps */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center shrink-0">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold theme-text">Email</h2>
                  <p className="mt-1 text-sm theme-text-muted">{BRAND.email}</p>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="mt-3 inline-flex items-center rounded-lg theme-btn-primary px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    Email {BRAND.name}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center shrink-0">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold theme-text">Phone</h2>
                  <p className="mt-1 text-sm theme-text-muted">{BRAND.phone}</p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-3 inline-flex items-center rounded-lg theme-btn-primary px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    Call {BRAND.name}
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center shrink-0">
                  <MessageCircle size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold theme-text">WhatsApp</h2>
                  <p className="mt-1 text-sm theme-text-muted">
                    Direct project discussion and support via WhatsApp.
                  </p>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center rounded-lg bg-[#4F7C82] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B2E33] transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-lg bg-[#B8E3E9]/45 dark:bg-[#4F7C82]/30 text-[#0B2E33] dark:text-[#B8E3E9] flex items-center justify-center shrink-0">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="text-base font-bold theme-text">Studio Location</h2>
                  <p className="mt-1 text-sm theme-text-muted">{BRAND.location}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {BRAND.social.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-md border theme-border px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82] transition-colors"
                      >
                        {item.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* What Happens Next */}
            <div className="rounded-xl border theme-border theme-surface-subtle p-6">
              <div className="flex items-center gap-2 theme-text">
                <Clock size={18} className="theme-text-muted" aria-hidden="true" />
                <h2 className="text-base font-bold">What Happens Next</h2>
              </div>
              <ol className="mt-3 space-y-2 text-sm theme-text-secondary">
                <li>1. {BRAND.name} reviews your inquiry and project goals.</li>
                <li>2. You receive a direct response to clarify scope and timeline.</li>
                <li>3. We align on deliverables and kick off development.</li>
              </ol>
              <Link
                to="/started"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold theme-text-muted hover:theme-text"
              >
                Start a Project <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border theme-border theme-surface p-8 md:p-10">
              <h2 className="text-2xl font-bold theme-text">
                Project Inquiry Form
              </h2>
              <p className="mt-2 text-sm theme-text-muted">
                Tell us about what you want to build and we will respond with clear next
                steps.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold theme-text mb-1.5"
                    >
                      Full Name <span className="theme-text-muted">*</span>
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your full name"
                      aria-invalid={Boolean(errors.fullName)}
                      className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none"
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold theme-text mb-1.5"
                    >
                      Email Address <span className="theme-text-muted">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-sm font-semibold theme-text mb-1.5"
                    >
                      Phone Number <span className="theme-text-muted">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="+92 300 0000000"
                      aria-invalid={Boolean(errors.phone)}
                      className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="projectName"
                      className="block text-sm font-semibold theme-text mb-1.5"
                    >
                      Project Name{" "}
                      <span className="text-xs font-normal theme-text-muted">(optional)</span>
                    </label>
                    <input
                      id="projectName"
                      type="text"
                      value={projectName}
                      onChange={(e) => setProjectName(e.target.value)}
                      placeholder="e.g. Acme Portal or Store Redesign"
                      className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="budget"
                    className="block text-sm font-semibold theme-text mb-1.5"
                  >
                    Project Budget / Inquiry{" "}
                    <span className="text-xs font-normal theme-text-muted">(optional)</span>
                  </label>
                  <input
                    id="budget"
                    type="text"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder="Prefer to discuss, or enter your budget / inquiry"
                    className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="details"
                    className="block text-sm font-semibold theme-text mb-1.5"
                  >
                    Project Details <span className="theme-text-muted">*</span>
                  </label>
                  <textarea
                    id="details"
                    rows={5}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us about your idea, the problem you want to solve, or the digital product you want to build..."
                    aria-invalid={Boolean(errors.details)}
                    className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text placeholder:opacity-60 focus:border-[#4F7C82] focus:outline-none resize-y"
                  />
                  {errors.details && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
                      {errors.details}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex items-center justify-center gap-2 rounded-lg theme-btn-primary px-6 py-3.5 text-sm font-semibold disabled:opacity-60 transition-colors"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                      Sending Inquiry...
                    </>
                  ) : (
                    <>
                      <Send size={17} aria-hidden="true" />
                      Send Project Inquiry
                    </>
                  )}
                </button>

                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[#4F7C82] bg-[#B8E3E9]/35 dark:bg-[#4F7C82]/25 p-4 text-sm theme-text"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold">Inquiry sent successfully</p>
                      <p className="mt-0.5 theme-text-secondary">
                        Thank you for reaching out. Tanveer will review your project
                        details and reply soon.
                      </p>
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-red-400 bg-red-50 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-200"
                  >
                    <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-bold">Could not send inquiry</p>
                      <p className="mt-0.5">{errorMessage}</p>
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
