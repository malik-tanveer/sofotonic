import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import SEO from "../components/SEO";
import ProductPreview from "../components/ProductPreview";
import { EmptyState, LoadingState } from "../components/LoadingState";
import { DEFAULT_PROJECTS, fetchPublishedProjects } from "../lib/cmsService";
import type { ProjectRecord } from "../types/cms";

export default function Projects() {
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchPublishedProjects().then((data) => {
      if (mounted) {
        setProjects(data);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <main id="main-content">
      <SEO
        title="Projects & Digital Products"
        description="Explore Sofotonic's independent digital products: SmartBiz OS, ESTAVO, Sofomsg, and Sofotonic Brief."
        path="/projects"
      />

      {/* Header */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-22 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Projects &amp; Products
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Digital products engineered by Sofotonic
          </h1>
          <p className="mt-5 text-lg text-[#E6F4F6]/85 max-w-3xl leading-relaxed">
            Alongside client services, Sofotonic designs and develops independent software
            products focused on business operations, real estate, private messaging, and
            AI-assisted news.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 md:py-22 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingState label="Loading Sofotonic projects..." />
          ) : projects.length === 0 ? (
            <EmptyState
              title="No published projects yet"
              description="Projects published from the Sofotonic Admin Dashboard will appear here."
              actionLabel="Contact Tanveer"
              actionTo="/contact"
            />
          ) : (
            <div className="grid md:grid-cols-2 gap-8">
              {projects.map((project, idx) => (
                <article
                  key={project.id}
                  className="rounded-xl border theme-border theme-surface p-6 sm:p-8 flex flex-col justify-between hover:border-[#4F7C82] transition-colors"
                >
                  <div>
                    {project.coverImageUrl ? (
                      <div className="aspect-[16/9] rounded-xl overflow-hidden border theme-border bg-[#0B2E33]">
                        <img
                          src={project.coverImageUrl}
                          alt={`${project.name} preview`}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <ProductPreview slug={project.slug} />
                    )}

                    <div className="mt-6 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wider theme-text-muted">
                          {project.category}
                        </p>
                        <h2 className="mt-1 text-2xl font-bold theme-text">{project.name}</h2>
                      </div>
                      <span className="rounded-full bg-[#B8E3E9]/50 dark:bg-[#4F7C82]/30 px-3 py-1 text-xs font-bold theme-text shrink-0">
                        0{idx + 1}
                      </span>
                    </div>

                    <p className="mt-4 text-base theme-text-secondary leading-relaxed">
                      {project.shortDesc}
                    </p>

                    <div className="mt-6">
                      <h3 className="text-xs font-bold uppercase tracking-wider theme-text-muted mb-3">
                        Key Features
                      </h3>
                      <ul className="space-y-2">
                        {project.keyFeatures.slice(0, 4).map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2 text-sm theme-text-secondary"
                          >
                            <CheckCircle2
                              size={16}
                              className="theme-text-muted mt-0.5 shrink-0"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t theme-border flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-4 py-2.5 text-sm font-semibold transition-colors"
                    >
                      Project Details
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted hover:theme-text"
                      >
                        Live Website
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    ) : (
                      <Link
                        to={`/contact?subject=${encodeURIComponent(`Inquiry about ${project.name}`)}`}
                        className="text-sm font-semibold theme-text-muted hover:theme-text transition-colors"
                      >
                        Contact Us
                      </Link>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B2E33] dark:bg-[#06181B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Want to build a custom product?</h2>
          <p className="mt-3 text-[#B8E3E9]">
            Let&apos;s discuss how Sofotonic can design and engineer your software platform.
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
