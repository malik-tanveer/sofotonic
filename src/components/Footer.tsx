import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import {
  DEFAULT_FOOTER_SETTINGS,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  fetchFooterSettings,
  fetchPublishedProjects,
  fetchPublishedServices,
} from "../lib/cmsService";
import type { FooterSettings, ProjectRecord, ServiceRecord } from "../types/cms";

export default function Footer() {
  const [settings, setSettings] = useState<FooterSettings>(DEFAULT_FOOTER_SETTINGS);
  const [projects, setProjects] = useState<ProjectRecord[]>(DEFAULT_PROJECTS);
  const [services, setServices] = useState<ServiceRecord[]>(DEFAULT_SERVICES);

  useEffect(() => {
    let mounted = true;
    Promise.all([
      fetchFooterSettings(),
      fetchPublishedProjects(),
      fetchPublishedServices(),
    ]).then(([footerData, projData, srvData]) => {
      if (!mounted) return;
      setSettings(footerData);
      setProjects(projData);
      setServices(srvData);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const enabledNav = settings.navLinks.filter((l) => l.enabled);
  const enabledSocial = settings.socialLinks.filter((l) => l.enabled);
  const enabledLegal = settings.legalLinks.filter((l) => l.enabled);
  return (
    <footer className="bg-[#0B2E33] dark:bg-[#06181B] text-[#E6F4F6] border-t border-[#4F7C82]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5 mb-4">
              <img
                src={settings.logoUrl || "/logo.png"}
                alt="Sofotonic logo"
                className="w-9 h-9 object-contain"
              />
              <span className="text-xl font-bold text-white tracking-tight">
                Sofotonic
              </span>
            </Link>
            <p className="text-sm text-[#93B1B5] leading-relaxed max-w-sm">
              {settings.brandDescription}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {enabledSocial.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center rounded-md border border-[#4F7C82]/40 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#B8E3E9] hover:bg-[#4F7C82]/30 hover:text-white transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B8E3E9] mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {enabledNav.map((link) => (
                <li key={link.id}>
                  <Link
                    to={link.url}
                    className="text-[#E6F4F6]/80 hover:text-[#B8E3E9] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B8E3E9] mb-4">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-[#E6F4F6]/80 hover:text-[#B8E3E9] transition-colors"
                  >
                    {service.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B8E3E9] mb-4">
              Products
            </h2>
            <ul className="space-y-2.5 text-sm">
              {projects.map((project) => (
                <li key={project.id}>
                  <Link
                    to={`/projects/${project.slug}`}
                    className="text-[#E6F4F6]/80 hover:text-[#B8E3E9] transition-colors"
                  >
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#B8E3E9] mb-4">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-[#E6F4F6]/85">
              <li>
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex items-start gap-2 hover:text-[#B8E3E9] transition-colors break-all"
                >
                  <Mail size={15} className="mt-0.5 shrink-0 text-[#93B1B5]" aria-hidden="true" />
                  <span>{settings.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={settings.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-start gap-2 hover:text-[#B8E3E9] transition-colors"
                >
                  <MessageCircle size={15} className="mt-0.5 shrink-0 text-[#93B1B5]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-[#93B1B5]">
                <MapPin size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                <span>{settings.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Copyright */}
        <div className="mt-14 pt-8 border-t border-[#4F7C82]/30 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#93B1B5]">
          <p>{settings.copyrightText}</p>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {enabledLegal.map((link) => (
              <Link
                key={link.id}
                to={link.url}
                className="hover:text-[#B8E3E9] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
