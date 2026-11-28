import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Loader2,
  MessageSquare,
  Rocket,
} from "lucide-react";
import SEO from "../components/SEO";
import { BRAND } from "../data/siteData";
import { submitInquiry } from "../lib/cmsService";

export default function GetStarted() {
  const [searchParams] = useSearchParams();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectName, setProjectName] = useState(searchParams.get("service") || "");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [validationError, setValidationError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError("");

    if (!name.trim() || !email.trim() || !notes.trim()) {
      setValidationError("Please complete your name, email address, and project details.");
      return;
    }

    setStatus("sending");

    try {
      await submitInquiry({
        fullName: name,
        email,
        projectName,
        details: notes,
      });
      setStatus("success");
      setName("");
      setEmail("");
      setProjectName("");
      setNotes("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <main id="main-content">
      <SEO
        title="Get Started"
        description="Start your website, application, or custom digital product project with Sofotonic."
        path="/started"
      />

      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-20 border-b border-[#4F7C82]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Start Your Project
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            Launch your next digital product with Sofotonic
          </h1>
          <p className="mt-4 text-lg text-[#E6F4F6]/85 max-w-2xl mx-auto">
            Share what you are building and receive a clear, practical plan from {BRAND.name}.
          </p>
        </div>
      </section>

      {/* 3-Step Overview */}
      <section className="py-12 theme-bg-alt border-b theme-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="rounded-xl border theme-border theme-bg p-6">
            <MessageSquare size={22} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold theme-text">1. Share Your Idea</h2>
            <p className="mt-1.5 text-sm theme-text-muted">
              Tell us what you are building, your timeline, and your goals.
            </p>
          </div>
          <div className="rounded-xl border theme-border theme-bg p-6">
            <ClipboardList size={22} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold theme-text">2. Get a Clear Plan</h2>
            <p className="mt-1.5 text-sm theme-text-muted">
              {BRAND.name} reviews your brief and replies with scope, approach, and next steps.
            </p>
          </div>
          <div className="rounded-xl border theme-border theme-bg p-6">
            <Rocket size={22} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-3 text-base font-bold theme-text">3. Build &amp; Launch</h2>
            <p className="mt-1.5 text-sm theme-text-muted">
              We design, engineer, test, and launch your digital product cleanly.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Start Form */}
      <section className="py-16 theme-bg">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border theme-border theme-surface p-8 md:p-10">
            <h2 className="text-2xl font-bold theme-text">Quick Project Brief</h2>
            <p className="mt-2 text-sm theme-text-muted">
              Prefer direct contact or a full budget form? Visit the{" "}
              <Link to="/contact" className="underline font-semibold theme-text">
                Contact page
              </Link>
              .
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div>
                <label
                  htmlFor="gs-name"
                  className="block text-sm font-semibold theme-text mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="gs-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gs-email"
                  className="block text-sm font-semibold theme-text mb-1.5"
                >
                  Email Address *
                </label>
                <input
                  id="gs-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gs-project"
                  className="block text-sm font-semibold theme-text mb-1.5"
                >
                  Project Name{" "}
                  <span className="text-xs font-normal theme-text-muted">(optional)</span>
                </label>
                <input
                  id="gs-project"
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  placeholder="e.g. Company Website or SaaS MVP"
                  className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="gs-notes"
                  className="block text-sm font-semibold theme-text mb-1.5"
                >
                  Project Details *
                </label>
                <textarea
                  id="gs-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us about your idea, the problem you want to solve, or the digital product you want to build..."
                  className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              {validationError && (
                <p role="alert" className="text-xs font-semibold text-red-600 dark:text-red-400">
                  {validationError}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg theme-btn-primary px-6 py-3.5 text-sm font-semibold disabled:opacity-60 transition-colors"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 size={17} className="animate-spin" aria-hidden="true" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Project Inquiry
                    <ArrowRight size={17} aria-hidden="true" />
                  </>
                )}
              </button>

              {status === "success" && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 rounded-xl border border-[#4F7C82] bg-[#B8E3E9]/35 dark:bg-[#4F7C82]/25 p-4 text-sm theme-text"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>Thanks! Your project brief has been sent to {BRAND.name}.</span>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-red-400 bg-red-50 dark:bg-red-950/50 p-4 text-sm text-red-900 dark:text-red-200"
                >
                  <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    Message could not be sent right now. Please{" "}
                    <a href={`mailto:${BRAND.email}`} className="underline font-semibold">
                      Email {BRAND.name}
                    </a>{" "}
                    or reach out on{" "}
                    <a
                      href={BRAND.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      className="underline font-semibold"
                    >
                      WhatsApp
                    </a>
                    .
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
