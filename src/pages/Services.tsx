import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import SEO from "../components/SEO";
import ServiceIcon from "../components/ServiceIcon";
import { EmptyState, LoadingState } from "../components/LoadingState";
import { WORK_PROCESS } from "../data/siteData";
import { DEFAULT_SERVICES, fetchPublishedServices } from "../lib/cmsService";
import type { ServiceRecord } from "../types/cms";

export default function Services() {
  const [services, setServices] = useState<ServiceRecord[]>(DEFAULT_SERVICES);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchPublishedServices().then((data) => {
      if (mounted) {
        setServices(data);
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
        title="Services"
        description="Explore Sofotonic's digital services: website development, mobile app development, graphic design & UI/UX, social media management, digital marketing & SEO, e-commerce, and WordPress & Shopify."
        path="/services"
      />

      {/* Header */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-22 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Our Services
          </p>
          <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-tight max-w-3xl">
            Complete digital services built for clarity and growth.
          </h1>
          <p className="mt-5 text-lg text-[#E6F4F6]/85 max-w-3xl leading-relaxed">
            From brand identity and UI/UX design to full-stack web apps, mobile apps,
            e-commerce stores, and SEO—Sofotonic provides everything your business needs
            under one roof.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-22 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <LoadingState label="Loading Sofotonic services..." />
          ) : services.length === 0 ? (
            <EmptyState
              title="No published services yet"
              description="Services published from the Sofotonic Admin Dashboard will appear here."
              actionLabel="Contact Sofotonic"
              actionTo="/contact"
            />
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => (
                <article
                  key={service.id}
                  className="rounded-xl border theme-border theme-surface p-7 flex flex-col justify-between hover:border-[#4F7C82] transition-colors"
                >
                  <div>
                    <div className="w-12 h-12 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center">
                      <ServiceIcon name={service.iconName} size={24} />
                    </div>
                    <h2 className="mt-5 text-xl font-bold theme-text">{service.title}</h2>
                    <p className="mt-2.5 text-sm theme-text-secondary leading-relaxed">
                      {service.shortDesc}
                    </p>
                    <ul className="mt-5 space-y-2">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm theme-text-secondary"
                        >
                          <CheckCircle2
                            size={15}
                            className="theme-text-muted mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-5 border-t theme-border">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold theme-text-muted hover:theme-text transition-colors"
                    >
                      View service details
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Process Summary */}
      <section className="py-16 theme-bg-alt border-y theme-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-bold uppercase tracking-widest theme-text-muted">
              How We Deliver
            </p>
            <h2 className="mt-2 text-3xl font-bold theme-text">
              A structured six-step studio workflow
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {WORK_PROCESS.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border theme-border theme-bg p-5"
              >
                <span className="text-xs font-bold theme-text-muted">{stage.step}</span>
                <h3 className="mt-1.5 text-base font-bold theme-text">{stage.title}</h3>
                <p className="mt-1.5 text-xs theme-text-muted leading-relaxed">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0B2E33] dark:bg-[#06181B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">Not sure which service fits best?</h2>
          <p className="mt-3 text-[#B8E3E9]">
            Tell us about your business goals and we will recommend a practical scope.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/started"
              className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
            >
              Start Your Project
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-[#93B1B5]/50 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contact Sofotonic
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
