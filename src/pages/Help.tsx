import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MessageCircle,
  Phone,
  Search,
} from "lucide-react";
import SEO from "../components/SEO";
import { EmptyState } from "../components/LoadingState";
import { BRAND, HELP_FAQS, type FaqItem } from "../data/siteData";

const CATEGORIES: Array<"All" | FaqItem["category"]> = [
  "All",
  "General",
  "Services",
  "Projects",
  "Pricing",
  "Support",
];

export default function Help() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<"All" | FaqItem["category"]>("All");
  const [openId, setOpenId] = useState<string | null>(HELP_FAQS[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HELP_FAQS.filter((item) => {
      const matchesCategory =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchesQuery =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <main id="main-content">
      <SEO
        title="Help & Support"
        description="Frequently asked questions, project inquiry guidance, and direct email or WhatsApp support for Sofotonic."
        path="/help"
      />

      {/* Header */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-20 border-b border-[#4F7C82]/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Help &amp; Support
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight">
            How can we help you?
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E6F4F6]/85 max-w-2xl mx-auto">
            Browse answers about Sofotonic&apos;s services, digital products, pricing, and
            how to start a project.
          </p>

          {/* Search Bar */}
          <div className="mt-8 max-w-xl mx-auto relative">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#93B1B5]"
              aria-hidden="true"
            />
            <label htmlFor="faq-search" className="sr-only">
              Search frequently asked questions
            </label>
            <input
              id="faq-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g., SmartBiz OS, pricing, WordPress)..."
              className="w-full rounded-xl border border-[#4F7C82]/50 bg-[#072125] pl-11 pr-4 py-3.5 text-sm text-white placeholder-[#93B1B5] focus:border-[#B8E3E9] focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 theme-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex flex-wrap justify-center gap-2 mb-10"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-[#0B2E33] text-[#B8E3E9] dark:bg-[#B8E3E9] dark:text-[#0B2E33]"
                      : "theme-surface border theme-border theme-text hover:border-[#4F7C82]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {filteredFaqs.length === 0 ? (
            <EmptyState
              title="No matching questions found"
              description="Try another keyword or clear your category filter to view all help topics."
              actionLabel="Reset search"
              onReset={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
            />
          ) : (
            <div className="space-y-3">
              {filteredFaqs.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="rounded-xl border theme-border theme-surface overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:opacity-90 transition-opacity"
                    >
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider theme-text-muted">
                          {faq.category}
                        </span>
                        <h2 className="text-base font-bold theme-text mt-0.5">
                          {faq.question}
                        </h2>
                      </div>
                      <ChevronDown
                        size={18}
                        className={`theme-text-muted shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm theme-text-secondary leading-relaxed border-t theme-border">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Guidance & Direct Support */}
      <section className="py-16 theme-bg-alt border-t theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            <div className="rounded-xl border theme-border theme-bg p-6">
              <h2 className="text-lg font-bold theme-text">How to Start a Project</h2>
              <p className="mt-2 text-sm theme-text-secondary leading-relaxed">
                Share your goals and timeline on our Get Started page. We review your brief
                and reply with clear next steps.
              </p>
              <Link
                to="/started"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted hover:theme-text"
              >
                Start a Project <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>

            <div className="rounded-xl border theme-border theme-bg p-6">
              <Mail size={20} className="theme-text-muted" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-bold theme-text">Email Support</h2>
              <p className="mt-2 text-sm theme-text-secondary leading-relaxed">
                Send detailed inquiries, project documents, or technical questions directly to
                {BRAND.email}.
              </p>
              <a
                href={`mailto:${BRAND.email}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted hover:theme-text"
              >
                Email Us
              </a>
            </div>

            <div className="rounded-xl border theme-border theme-bg p-6">
              <MessageCircle size={20} className="theme-text-muted" aria-hidden="true" />
              <h2 className="mt-3 text-lg font-bold theme-text">WhatsApp &amp; Phone</h2>
              <p className="mt-2 text-sm theme-text-secondary leading-relaxed">
                Prefer a quick chat or voice call? Reach {BRAND.name} directly on WhatsApp or
                phone.
              </p>
              <div className="mt-4 flex flex-wrap gap-4">
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted hover:theme-text"
                >
                  WhatsApp
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold theme-text hover:opacity-80"
                >
                  <Phone size={14} aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
