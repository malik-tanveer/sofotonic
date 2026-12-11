import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Building,
  CheckCircle2,
  Layers,
  MessageSquareQuote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import SEO from "../components/SEO";
import ServiceIcon from "../components/ServiceIcon";
import ProductPreview from "../components/ProductPreview";
import {
  BRAND,
  PROJECTS,
  SERVICES,
  WHY_CHOOSE_SOFOTONIC,
  WORK_PROCESS,
} from "../data/siteData";

const revealProps = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.35, ease: "easeOut" as const },
};

export default function Home() {
  const [activeProductSlug, setActiveProductSlug] = useState(PROJECTS[0].slug);
  const activeProduct =
    PROJECTS.find((p) => p.slug === activeProductSlug) ?? PROJECTS[0];

  return (
    <main id="main-content">
      <SEO
        title="Sofotonic | From Ideas to Powerful Digital Products"
        description={BRAND.description}
        path="/"
      />

      {/* Hero Section */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-6"
            >
              <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-[#4F7C82]/50 bg-[#4F7C82]/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8E3E9]">
                <img src="/logo.png" alt="" className="w-4 h-4 object-contain" />
                <span className="min-w-0 break-words">Digital Product &amp; Software Studio · {BRAND.location}</span>
              </div>

              <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[3.25rem] font-extrabold tracking-tight text-white leading-[1.1]">
                From Ideas to Powerful Digital Products
              </h1>

              <p className="mt-6 text-lg text-[#E6F4F6]/85 leading-relaxed max-w-xl">
                We design and build websites, applications, and custom digital products
                that help businesses solve real problems and grow with confidence.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/started"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3.5 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
                >
                  Start Your Project
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#93B1B5]/50 bg-white/5 px-6 py-3.5 text-base font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Explore Our Work
                </Link>
              </div>
            </motion.div>

            {/* Product-Focused Browser & UI Preview */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="lg:col-span-6 min-w-0"
            >
              <div className="min-w-0 rounded-xl border border-[#4F7C82]/45 bg-[#072125] p-3 sm:p-5 lg:p-6 shadow-2xl">
                {/* Mockup Window Chrome */}
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-b border-[#4F7C82]/30 pb-3.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img src="/logo.png" alt="Sofotonic" className="w-6 h-6 object-contain" />
                    <span className="truncate text-sm font-bold text-white">
                      Sofotonic Product Suite
                    </span>
                  </div>
                  <span className="hidden shrink-0 text-xs font-medium text-[#B8E3E9] sm:block">
                    Custom Software &amp; Platforms
                  </span>
                </div>

                {/* Product Switcher Tabs */}
                <div
                  role="tablist"
                  aria-label="Sofotonic product previews"
                  className="mt-4 flex flex-wrap gap-2"
                >
                  {PROJECTS.map((project) => {
                    const selected = project.slug === activeProduct.slug;
                    return (
                      <button
                        key={project.slug}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveProductSlug(project.slug)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          selected
                            ? "bg-[#B8E3E9] text-[#0B2E33]"
                            : "bg-white/5 text-[#E6F4F6]/80 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {project.name}
                      </button>
                    );
                  })}
                </div>

                {/* Active Product Preview */}
                <div className="mt-4">
                  <ProductPreview slug={activeProduct.slug} />
                </div>

                <div className="mt-4 flex items-center justify-between gap-4 pt-3 border-t border-[#4F7C82]/25">
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      {activeProduct.name}
                    </p>
                    <p className="text-xs text-[#93B1B5] truncate">
                      {activeProduct.category}
                    </p>
                  </div>
                  <Link
                    to={activeProduct.path}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7C82]/35 px-3 py-1.5 text-xs font-semibold text-[#B8E3E9] hover:bg-[#4F7C82]/60 hover:text-white transition-colors shrink-0"
                  >
                    View Project
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <motion.section {...revealProps} className="py-16 md:py-22 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
                About Sofotonic
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold theme-text tracking-tight">
                An independent studio engineering software and digital products
              </h2>
              <p className="mt-5 text-base theme-text-secondary leading-relaxed">
                {BRAND.description} From custom client platforms to our own software
                products, we focus on clear architecture, responsive design, and practical
                utility.
              </p>
              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 font-semibold theme-text-muted hover:theme-text transition-colors"
                >
                  Learn More About Us
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 grid sm:grid-cols-2 gap-4">
              <div className="rounded-xl border theme-border theme-surface p-6">
                <Layers size={22} className="theme-text-muted" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold theme-text">Client Software</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  Custom websites, web applications, mobile apps, and e-commerce built for
                  reliability.
                </p>
              </div>
              <div className="rounded-xl border theme-border theme-surface p-6">
                <Sparkles size={22} className="theme-text-muted" aria-hidden="true" />
                <h3 className="mt-4 text-base font-bold theme-text">Studio Products</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  Independent platforms built by Sofotonic for business operations, real
                  estate, privacy, and news.
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Built with Purpose. Designed for Growth. (Featured Projects) */}
      <motion.section
        {...revealProps}
        className="py-16 md:py-22 theme-bg-alt border-y theme-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
                Independent Studio Products
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold theme-text tracking-tight">
                Built with Purpose. Designed for Growth.
              </h2>
              <p className="mt-3 text-base theme-text-muted max-w-2xl">
                Our four independent products demonstrate how Sofotonic turns real-world
                needs into structured digital software.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 text-sm font-semibold theme-text-muted hover:theme-text transition-colors shrink-0"
            >
              View all projects
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {PROJECTS.map((project) => (
              <article
                key={project.slug}
                className="rounded-xl border theme-border theme-bg p-6 sm:p-7 flex flex-col justify-between hover:border-[#4F7C82] transition-colors"
              >
                <div>
                  <ProductPreview slug={project.slug} />

                  <div className="mt-5">
                    <span className="text-xs font-bold uppercase tracking-wider theme-text-muted">
                      {project.category}
                    </span>
                    <h3 className="mt-1 text-xl font-bold theme-text">{project.name}</h3>
                    <p className="mt-2 text-sm theme-text-secondary leading-relaxed">
                      {project.shortDesc}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {project.keyFeatures.slice(0, 3).map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-sm theme-text-secondary"
                      >
                        <CheckCircle2
                          size={15}
                          className="theme-text-muted mt-0.5 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t theme-border flex items-center justify-between gap-4">
                  <Link
                    to={project.path}
                    className="inline-flex items-center gap-1.5 rounded-lg theme-btn-primary px-4 py-2 text-sm font-semibold transition-colors"
                  >
                    Project Details
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <span className="text-xs font-medium theme-text-muted">
                    {project.statusLabel}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Services Preview */}
      <motion.section {...revealProps} className="py-16 md:py-22 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
                Our Services
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold theme-text tracking-tight">
                Full-cycle design, engineering &amp; growth
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold theme-text-muted hover:theme-text transition-colors"
            >
              Explore all services
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={service.path}
                className="group rounded-xl border theme-border theme-surface p-6 hover:border-[#4F7C82] transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center">
                    <ServiceIcon name={service.iconName} size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold theme-text group-hover:text-[#4F7C82] dark:group-hover:text-[#B8E3E9] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted group-hover:theme-text">
                  Learn more
                  <ArrowRight size={15} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Social Proof & Trust Section (Editable Placeholders) */}
      <motion.section
        {...revealProps}
        className="py-16 md:py-22 theme-bg-alt border-y theme-border"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
              Trust &amp; Collaboration
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold theme-text tracking-tight">
              Client Partnerships &amp; Case Studies
            </h2>
            <p className="mt-3 text-base theme-text-muted">
              Structured spaces reserved for verified client feedback, partner brands, and
              published project outcomes as engagements conclude.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Client Testimonials Placeholder */}
            <div className="rounded-xl border border-dashed theme-border theme-bg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <MessageSquareQuote size={20} className="theme-text-muted" aria-hidden="true" />
                  <span className="rounded-md bg-[#B8E3E9]/40 dark:bg-[#4F7C82]/30 px-2.5 py-0.5 text-[11px] font-semibold theme-text">
                    Editable Slot
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold theme-text">Client Testimonials</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  Verified client reviews and quotes will be published here once approved by
                  collaborating businesses.
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold theme-text-muted hover:theme-text"
              >
                Work with Sofotonic <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>

            {/* Client Logos Placeholder */}
            <div className="rounded-xl border border-dashed theme-border theme-bg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Building size={20} className="theme-text-muted" aria-hidden="true" />
                  <span className="rounded-md bg-[#B8E3E9]/40 dark:bg-[#4F7C82]/30 px-2.5 py-0.5 text-[11px] font-semibold theme-text">
                    Editable Slot
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold theme-text">Client &amp; Partner Logos</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  Reserved for official logos of businesses and founders who partner with
                  Sofotonic on custom software.
                </p>
              </div>
              <div className="mt-6 grid grid-cols-3 gap-2">
                {["Partner 01", "Partner 02", "Partner 03"].map((slot) => (
                  <div
                    key={slot}
                    className="rounded-lg border theme-border theme-surface py-2 text-center text-[11px] font-medium theme-text-muted"
                  >
                    {slot}
                  </div>
                ))}
              </div>
            </div>

            {/* Case Studies & Outcomes Placeholder */}
            <div className="rounded-xl border border-dashed theme-border theme-bg p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Award size={20} className="theme-text-muted" aria-hidden="true" />
                  <span className="rounded-md bg-[#B8E3E9]/40 dark:bg-[#4F7C82]/30 px-2.5 py-0.5 text-[11px] font-semibold theme-text">
                    Editable Slot
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold theme-text">
                  Project Outcomes &amp; Case Studies
                </h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  Documented technical case studies, architecture breakdowns, and measurable
                  client project outcomes.
                </p>
              </div>
              <Link
                to="/projects"
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold theme-text-muted hover:theme-text"
              >
                Explore studio products <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Why Choose Sofotonic */}
      <motion.section {...revealProps} className="py-16 md:py-22 bg-[#0B2E33] dark:bg-[#06181B] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
              Why Choose Sofotonic
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight">
              Disciplined engineering and clear communication
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CHOOSE_SOFOTONIC.map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-[#4F7C82]/40 bg-white/5 p-6"
              >
                <ShieldCheck size={20} className="text-[#B8E3E9]" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-[#E6F4F6]/80 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Work Process */}
      <motion.section {...revealProps} className="py-16 md:py-22 theme-bg border-b theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
              Work Process
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold theme-text tracking-tight">
              How we take products from idea to launch
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WORK_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border theme-border theme-surface p-6"
              >
                <span className="inline-block rounded-md bg-[#0B2E33] px-2.5 py-1 text-xs font-bold text-[#B8E3E9]">
                  {stage.step}
                </span>
                <h3 className="mt-4 text-lg font-bold theme-text">{stage.title}</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Final CTA Section */}
      <section className="py-16 md:py-22 theme-surface-subtle">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold theme-text tracking-tight">
            Ready to build your next digital product?
          </h2>
          <p className="mt-4 text-lg theme-text-secondary">
            Share your idea or business goals and let&apos;s plan the right solution.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/started"
              className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-7 py-3.5 text-base font-semibold transition-colors"
            >
              Start Your Project
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border theme-border theme-surface px-7 py-3.5 text-base font-semibold theme-text hover:border-[#4F7C82] transition-colors"
            >
              Talk to Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
