import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import SEO from "../components/SEO";
import ServiceIcon from "../components/ServiceIcon";
import { LoadingState } from "../components/LoadingState";
import {
  DEFAULT_SERVICES,
  fetchPublishedServices,
  fetchServiceBySlug,
} from "../lib/cmsService";
import type { ServiceRecord } from "../types/cms";
import NotFound from "./NotFound";

interface ServiceDetailProps {
  slug?: string;
}

export default function ServiceDetail({ slug: propSlug }: ServiceDetailProps) {
  const params = useParams<{ slug: string }>();
  const slug = propSlug || params.slug || "";

  const [service, setService] = useState<ServiceRecord | null>(
    () => DEFAULT_SERVICES.find((s) => s.slug === slug) ?? null
  );
  const [allServices, setAllServices] = useState<ServiceRecord[]>(DEFAULT_SERVICES);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchServiceBySlug(slug), fetchPublishedServices()]).then(
      ([srv, list]) => {
        if (!mounted) return;
        setService(srv);
        setAllServices(list);
        setLoading(false);
      }
    );
    return () => {
      mounted = false;
    };
  }, [slug]);

  if (loading && !service) {
    return (
      <main id="main-content" className="theme-bg py-20">
        <LoadingState label="Loading service details..." />
      </main>
    );
  }

  if (!service) {
    return <NotFound />;
  }

  const relatedServices = allServices
    .filter((s) => s.slug !== service.slug)
    .slice(0, 3);

  return (
    <main id="main-content">
      <SEO
        title={service.title}
        description={service.description}
        path={`/services/${service.slug}`}
      />

      {/* Hero */}
      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-16 md:py-22 border-b border-[#4F7C82]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#B8E3E9] hover:text-white transition-colors"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to all services
          </Link>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 border border-[#4F7C82]/40 px-3.5 py-2 text-[#B8E3E9] text-sm font-semibold">
                <ServiceIcon name={service.iconName} size={18} />
                <span>Sofotonic Service</span>
              </div>
              <h1 className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight">
                {service.title}
              </h1>
              <p className="mt-4 text-lg text-[#E6F4F6]/85 leading-relaxed">
                {service.tagline}
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to={`/started?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3.5 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
              >
                Start Your Project
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Description & Benefits */}
      <section className="py-16 theme-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold theme-text">Overview</h2>
            <p className="mt-4 text-base theme-text-secondary leading-relaxed">
              {service.description}
            </p>
            {service.imageUrl && (
              <div className="mt-6 rounded-xl overflow-hidden border theme-border">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}
          </div>
          {service.benefits && service.benefits.length > 0 && (
            <div className="lg:col-span-5 rounded-xl border theme-border theme-surface p-7 h-fit">
              <h2 className="text-lg font-bold theme-text">Key Benefits</h2>
              <ul className="mt-4 space-y-3">
                {service.benefits.map((benefit) => (
                  <li
                    key={benefit}
                    className="flex items-start gap-2.5 text-sm theme-text-secondary"
                  >
                    <CheckCircle2
                      size={17}
                      className="theme-text-muted mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* Features */}
      {service.features && service.features.length > 0 && (
        <section className="py-16 theme-bg-alt border-y theme-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold theme-text mb-8">
              What&apos;s Included
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {service.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border theme-border theme-bg p-6"
                >
                  <h3 className="text-lg font-bold theme-text">{feat.title}</h3>
                  <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                    {feat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Work Process */}
      {service.process && service.process.length > 0 && (
        <section className="py-16 theme-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold theme-text mb-8">
              How We Work on {service.shortTitle}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {service.process.map((item, idx) => (
                <div
                  key={item.step}
                  className="rounded-xl border theme-border theme-surface p-6"
                >
                  <span className="inline-block rounded-md bg-[#0B2E33] px-2.5 py-1 text-xs font-bold text-[#B8E3E9]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-4 text-base font-bold theme-text">{item.step}</h3>
                  <p className="mt-2 text-sm theme-text-muted leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {service.faqs && service.faqs.length > 0 && (
        <section className="py-16 theme-bg-alt border-y theme-border">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold theme-text mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border theme-border theme-bg overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="font-bold theme-text text-base">{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`theme-text-muted shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm theme-text-secondary leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Related Services */}
      {relatedServices.length > 0 && (
        <section className="py-16 theme-bg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold theme-text mb-6">Related Services</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.id}
                  to={`/services/${rel.slug}`}
                  className="rounded-xl border theme-border theme-surface p-6 hover:border-[#4F7C82] transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center">
                      <ServiceIcon name={rel.iconName} size={20} />
                    </div>
                    <h3 className="mt-4 text-lg font-bold theme-text">{rel.title}</h3>
                    <p className="mt-2 text-sm theme-text-muted">{rel.shortDesc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold theme-text-muted">
                    Explore <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section className="py-16 bg-[#0B2E33] dark:bg-[#06181B] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold">
            Ready to start your {service.shortTitle.toLowerCase()} project?
          </h2>
          <p className="mt-3 text-[#B8E3E9]">
            Contact Sofotonic to discuss scope, timeline, and next steps.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to={`/contact?subject=${encodeURIComponent(`Project Inquiry: ${service.title}`)}`}
              className="inline-flex items-center gap-2 rounded-lg bg-[#B8E3E9] px-6 py-3 text-base font-semibold text-[#0B2E33] hover:bg-white transition-colors"
            >
              Talk to Us
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              to="/help"
              className="inline-flex items-center gap-2 rounded-lg border border-[#93B1B5]/50 px-6 py-3 text-base font-semibold text-white hover:bg-white/10 transition-colors"
            >
              View FAQs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
