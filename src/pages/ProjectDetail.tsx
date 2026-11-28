import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Users } from "lucide-react";
import SEO from "../components/SEO";
import ProductPreview from "../components/ProductPreview";
import { LoadingState } from "../components/LoadingState";
import {
  DEFAULT_PROJECTS,
  fetchProjectBySlug,
  fetchPublishedProjects,
} from "../lib/cmsService";
import type { ProjectRecord } from "../types/cms";
import NotFound from "./NotFound";

interface ProjectDetailProps {
  slug?: string;
}

export default function ProjectDetail({ slug: propSlug }: ProjectDetailProps) {
  const params = useParams<{ slug: string }>();
  const slug = propSlug || params.slug || "";

  const [project, setProject] = useState<ProjectRecord | null>(
    () => DEFAULT_PROJECTS.find((p) => p.slug === slug) ?? null
  );
  const [allProjects, setAllProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchProjectBySlug(slug), fetchPublishedProjects()]).then(
      ([proj, list]) => {
        if (!mounted) return;
        setProject(proj);
        setAllProjects(list);
        setLoading(false);
      }
    );
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading && !project) {
    return (
      <main id="main-content" className="theme-bg py-20">
        <LoadingState label="Loading project details..." />
      </main>
    );
  }

  if (!project) {
    return <NotFound />;
  }

  const otherProjects = allProjects.filter((p) => p.slug !== project.slug);

  return (
    <main id="main-content">
      <SEO
        title={`${project.name} — ${project.category}`}
        description={project.shortDesc}
        path={`/projects/${project.slug}`}
      />

      {/* Hero */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-22 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B8E3E9] hover:text-white transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to all projects
          </Link>

          <div className="mt-8 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#4F7C82]/50 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#B8E3E9]">
                <img
                  src={project.logoUrl || "/logo.png"}
                  alt=""
                  className="w-4 h-4 object-contain"
                />
                <span>{project.category}</span>
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight">
                {project.name}
              </h1>
              <p className="mt-4 text-lg text-[#E6F4F6]/85 leading-relaxed">
                {project.tagline}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
                  >
                    Visit Live Website
                    <ExternalLink size={17} aria-hidden="true" />
                  </a>
                )}
                <Link
                  to={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${project.name}`)}`}
                  className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition-colors ${
                    project.liveUrl
                      ? "border border-[#93B1B5]/50 text-white hover:bg-white/10"
                      : "bg-[#B8E3E9] text-[#0B2E33] hover:bg-white"
                  }`}
                >
                  Talk to Us
                  <ArrowRight size={17} aria-hidden="true" />
                </Link>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#93B1B5]/50 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
                  >
                    GitHub
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              {project.coverImageUrl ? (
                <div className="rounded-xl overflow-hidden border border-[#4F7C82]/40 bg-[#072125]">
                  <img
                    src={project.coverImageUrl}
                    alt={`${project.name} showcase`}
                    className="w-full h-auto object-cover"
                  />
                </div>
              ) : (
                <ProductPreview slug={project.slug} />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Overview & Purpose */}
      <section className="py-16 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-xl border theme-border theme-surface p-8">
              <h2 className="text-2xl font-bold theme-text">Product Overview</h2>
              <p className="mt-3 text-base theme-text-secondary leading-relaxed">
                {project.overview}
              </p>

              <h3 className="mt-7 text-lg font-bold theme-text">Purpose &amp; Focus</h3>
              <p className="mt-2 text-base theme-text-secondary leading-relaxed">
                {project.purpose}
              </p>
            </div>

            {project.highlights && project.highlights.length > 0 && (
              <div className="grid sm:grid-cols-3 gap-4">
                {project.highlights.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border theme-border theme-surface p-5"
                  >
                    <h3 className="text-base font-bold theme-text">{item.title}</h3>
                    <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {project.screenshots && project.screenshots.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-xl font-bold theme-text">Screenshots</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {project.screenshots.map((src, i) => (
                    <div
                      key={src}
                      className="rounded-xl overflow-hidden border theme-border theme-surface"
                    >
                      <img
                        src={src}
                        alt={`${project.name} screenshot ${i + 1}`}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border theme-border theme-surface p-7">
              <h2 className="text-lg font-bold theme-text">Key Features</h2>
              <ul className="mt-4 space-y-3">
                {project.keyFeatures.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-sm theme-text-secondary"
                  >
                    <CheckCircle2
                      size={16}
                      className="theme-text-muted mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border theme-border theme-surface p-7">
              {project.audience && project.audience.length > 0 && (
                <>
                  <div className="flex items-center gap-2 theme-text">
                    <Users size={18} className="theme-text-muted" aria-hidden="true" />
                    <h2 className="text-lg font-bold">Built For</h2>
                  </div>
                  <ul className="mt-4 space-y-2 text-sm theme-text-secondary">
                    {project.audience.map((aud) => (
                      <li key={aud}>• {aud}</li>
                    ))}
                  </ul>
                </>
              )}

              <h3 className="mt-6 text-xs font-bold uppercase tracking-wider theme-text-muted">
                Technology Focus
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-[#0B2E33] px-3 py-1 text-xs font-semibold text-[#B8E3E9]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Other Projects */}
      {otherProjects.length > 0 && (
        <section className="py-16 theme-bg-alt border-t theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold theme-text mb-6">
              More Sofotonic Projects
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {otherProjects.slice(0, 3).map((other) => (
                <Link
                  key={other.id}
                  to={`/projects/${other.slug}`}
                  className="rounded-xl border theme-border theme-bg p-6 hover:border-[#4F7C82] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-semibold theme-text-muted">
                      {other.category}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold theme-text">{other.name}</h3>
                    <p className="mt-2 text-sm theme-text-muted">{other.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted">
                    Project Details <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
