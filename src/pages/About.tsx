import { Link } from "react-router-dom";
import { ArrowRight, Code2, Compass, Eye, HeartHandshake, Target } from "lucide-react";
import SEO from "../components/SEO";
import { BRAND, PROJECTS, SERVICES } from "../data/siteData";

const VALUES = [
  {
    title: "Clarity First",
    description:
      "Software and websites should feel effortless to understand, navigate, and maintain.",
  },
  {
    title: "Honest Engineering",
    description:
      "Clean code, realistic timelines, transparent scope, and zero inflated promises.",
  },
  {
    title: "Thoughtful Design",
    description:
      "Strong contrast, readable typography, and responsive layouts across every device.",
  },
  {
    title: "Long-Term Utility",
    description:
      "We build digital products and client platforms meant to stay useful as needs evolve.",
  },
];

const TECH_STACK = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Firebase",
  "WordPress",
  "Shopify",
  "REST APIs",
  "SEO & Analytics",
];

export default function About() {
  return (
    <main id="main-content">
      <SEO
        title="About Sofotonic"
        description="Learn about Sofotonic, founded by Tanveer in Karachi, Pakistan—building modern websites, applications, and useful digital products."
        path="/about"
      />

      {/* Header */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-22 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            About Us
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            An independent digital studio building clear, dependable software.
          </h1>
          <p className="mt-6 text-lg text-[#E6F4F6]/85 max-w-3xl leading-relaxed">
            {BRAND.description} Sofotonic combines client-focused digital services with
            in-house product development from {BRAND.location}.
          </p>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="py-16 md:py-20 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border theme-border theme-surface p-8 md:p-12 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
                Founder
              </p>
              <h2 className="mt-2 text-3xl font-bold theme-text">
                {BRAND.founder}
              </h2>
              <p className="mt-4 text-base theme-text-secondary leading-relaxed">
                Sofotonic was founded by Tanveer, a full-stack web and digital product
                developer based in {BRAND.location}. Working directly with an independent
                studio means clients collaborate straight with the person designing,
                architecting, and building their website or application.
              </p>
              <p className="mt-4 text-base theme-text-secondary leading-relaxed">
                Alongside client projects, Tanveer builds and maintains Sofotonic&apos;s own
                software products—bringing real product-building discipline into every client
                engagement.
              </p>
            </div>
            <div className="lg:col-span-4 rounded-xl bg-[#0B2E33] text-white p-6">
              <div className="flex items-center gap-3">
                <img src="/logo.png" alt="Sofotonic logo" className="w-10 h-10 object-contain" />
                <div>
                  <p className="font-bold">Sofotonic</p>
                  <p className="text-xs text-[#93B1B5]">{BRAND.location}</p>
                </div>
              </div>
              <div className="mt-6 space-y-2 text-sm text-[#E6F4F6]/85">
                <p>
                  <span className="text-[#93B1B5]">Email:</span> {BRAND.email}
                </p>
                <p>
                  <span className="text-[#93B1B5]">Phone:</span> {BRAND.phone}
                </p>
              </div>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-4 py-2.5 text-sm font-semibold text-[#0B2E33] hover:bg-white transition-colors"
              >
                Contact Us <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 theme-bg-alt border-y theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-xl border theme-border theme-bg p-8">
            <Target size={24} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold theme-text">Our Mission</h2>
            <p className="mt-3 text-base theme-text-secondary leading-relaxed">
              To help businesses and founders establish a credible, fast, and effective digital
              presence through modern web engineering, thoughtful design, and practical digital
              products.
            </p>
          </div>
          <div className="rounded-xl border theme-border theme-bg p-8">
            <Eye size={24} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-bold theme-text">Our Vision</h2>
            <p className="mt-3 text-base theme-text-secondary leading-relaxed">
              To grow Sofotonic as a trusted independent studio known for clean client
              delivery and useful, self-sustaining digital products that solve everyday
              problems clearly.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-20 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
              Core Values
            </p>
            <h2 className="mt-2 text-3xl font-bold theme-text">How we work</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-xl border theme-border theme-surface p-6"
              >
                <HeartHandshake size={20} className="theme-text-muted" aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold theme-text">{val.title}</h3>
                <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do & Technologies */}
      <section className="py-16 theme-bg-alt border-y theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
          <div>
            <Compass size={24} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold theme-text">What We Do</h2>
            <p className="mt-3 text-base theme-text-secondary leading-relaxed">
              Sofotonic covers the full digital lifecycle—from brand identity and UI/UX
              wireframes to website development, mobile apps, e-commerce, and digital
              marketing.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {SERVICES.map((srv) => (
                <Link
                  key={srv.slug}
                  to={srv.path}
                  className="rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm font-medium theme-text hover:border-[#4F7C82] transition-colors"
                >
                  {srv.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <Code2 size={24} className="theme-text-muted" aria-hidden="true" />
            <h2 className="mt-3 text-2xl font-bold theme-text">
              Our Approach &amp; Technologies
            </h2>
            <p className="mt-3 text-base theme-text-secondary leading-relaxed">
              We start by understanding your audience and business goals, then select proven
              technologies that keep your product fast, accessible, and easy to evolve.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {TECH_STACK.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg bg-[#0B2E33] px-3.5 py-1.5 text-xs font-semibold text-[#B8E3E9]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects & Digital Products */}
      <section className="py-16 md:py-20 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
                Studio Products
              </p>
              <h2 className="mt-2 text-3xl font-bold theme-text">
                Projects &amp; Digital Products
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted hover:theme-text"
            >
              Explore all projects
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROJECTS.map((project) => (
              <Link
                key={project.slug}
                to={project.path}
                className="rounded-xl border theme-border theme-surface p-6 hover:border-[#4F7C82] transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-semibold theme-text-muted">{project.category}</span>
                  <h3 className="mt-2 text-lg font-bold theme-text">{project.name}</h3>
                  <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                    {project.shortDesc}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold theme-text-muted">
                  Project Details <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B2E33] dark:bg-[#06181B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Ready to build something together?</h2>
          <p className="mt-3 text-[#B8E3E9]">
            Share your idea or project goals and get a clear plan from Tanveer.
          </p>
          <div className="mt-7">
            <Link
              to="/started"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
            >
              Start Your Project
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
