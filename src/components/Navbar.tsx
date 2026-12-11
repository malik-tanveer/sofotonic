import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, SERVICES } from "../data/siteData";
import { useTheme } from "../context/useTheme";

export default function Navbar() {
  const { pathname } = useLocation();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<"services" | "projects" | null>(null);
  const [mobileSubmenu, setMobileSubmenu] = useState<"services" | "projects" | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenDropdown(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Lock background scroll when mobile drawer is open
  useEffect(() => {
    if (mobileOpen) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev;
      };
    }
  }, [mobileOpen]);

  const closeMenus = () => {
    setMobileOpen(false);
    setOpenDropdown(null);
    setMobileSubmenu(null);
  };

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/";
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-200 border-b border-[#4F7C82]/25 ${
          scrolled
            ? "bg-[#0B2E33]/95 dark:bg-[#06181B]/95 shadow-lg shadow-[#0B2E33]/15 backdrop-blur-md"
            : "bg-[#0B2E33] dark:bg-[#06181B]"
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 rounded-md bg-[#B8E3E9] px-3 py-1.5 text-sm font-semibold text-[#0B2E33]"
        >
          Skip to main content
        </a>

        <nav
          aria-label="Main navigation"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4 lg:py-6 flex items-center justify-between gap-4"
        >
          {/* Brand Logo */}
          <Link
            to="/"
            onClick={closeMenus}
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
            aria-label="Sofotonic Home"
          >
            <img
              src="/logo.png"
              alt="Sofotonic logo"
              className="w-9 h-9 object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <span className="text-xl font-bold tracking-tight text-white">
              Sofotonic
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            <Link
              to="/"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/")
                  ? "text-[#B8E3E9] bg-white/10"
                  : "text-[#E6F4F6]/85 hover:text-white hover:bg-white/5"
              }`}
            >
              Home
            </Link>

            <Link
              to="/about"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/about")
                  ? "text-[#B8E3E9] bg-white/10"
                  : "text-[#E6F4F6]/85 hover:text-white hover:bg-white/5"
              }`}
            >
              About
            </Link>

            {/* Projects Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("projects")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/projects"
                aria-expanded={openDropdown === "projects"}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive("/projects")
                    ? "text-[#B8E3E9] bg-white/10"
                    : "text-[#E6F4F6]/85 hover:text-white hover:bg-white/5"
                }`}
              >
                Projects
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    openDropdown === "projects" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {openDropdown === "projects" && (
                <div
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) closeMenus();
                  }}
                  className="absolute left-0 top-full pt-2 w-72"
                >
                  <div className="rounded-xl bg-[#0B2E33] border border-[#4F7C82]/45 shadow-xl p-2">
                    <Link
                      to="/projects"
                      className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#B8E3E9] hover:bg-white/5"
                    >
                      All Projects Overview
                    </Link>
                    <div className="my-1 border-t border-[#4F7C82]/25" />
                    {PROJECTS.map((project) => (
                      <Link
                        key={project.slug}
                        to={project.path}
                        className={`block px-3 py-2 rounded-lg transition-colors ${
                          pathname === project.path
                            ? "bg-[#4F7C82]/30 text-[#B8E3E9]"
                            : "text-white hover:bg-white/10"
                        }`}
                      >
                        <div className="text-sm font-medium">{project.name}</div>
                        <div className="text-xs text-[#93B1B5] truncate">
                          {project.category}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown("services")}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <Link
                to="/services"
                aria-expanded={openDropdown === "services"}
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive("/services")
                    ? "text-[#B8E3E9] bg-white/10"
                    : "text-[#E6F4F6]/85 hover:text-white hover:bg-white/5"
                }`}
              >
                Services
                <ChevronDown
                  size={15}
                  className={`transition-transform duration-200 ${
                    openDropdown === "services" ? "rotate-180" : ""
                  }`}
                />
              </Link>

              {openDropdown === "services" && (
                <div
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) closeMenus();
                  }}
                  className="absolute left-0 top-full pt-2 w-72"
                >
                  <div className="rounded-xl bg-[#0B2E33] border border-[#4F7C82]/45 shadow-xl p-2">
                    <Link
                      to="/services"
                      className="block px-3 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider text-[#B8E3E9] hover:bg-white/5"
                    >
                      All Services Overview
                    </Link>
                    <div className="my-1 border-t border-[#4F7C82]/25" />
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={service.path}
                        className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                          pathname === service.path
                            ? "bg-[#4F7C82]/30 text-[#B8E3E9] font-medium"
                            : "text-[#E6F4F6] hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/contact"
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive("/contact")
                  ? "text-[#B8E3E9] bg-white/10"
                  : "text-[#E6F4F6]/85 hover:text-white hover:bg-white/5"
              }`}
            >
              Contact
            </Link>
          </div>

          {/* Desktop Actions: Theme Toggle + Get Started CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#4F7C82]/45 bg-white/5 text-[#B8E3E9] hover:bg-white/15 hover:text-white transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            <Link
              to="/started"
              className="inline-flex items-center justify-center rounded-lg bg-[#B8E3E9] px-4 py-2 text-sm font-semibold text-[#0B2E33] hover:bg-white transition-colors"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#4F7C82]/40 bg-white/5 text-[#B8E3E9] hover:bg-white/10 transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={18} aria-hidden="true" />
              ) : (
                <Moon size={18} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex items-center justify-center p-2 rounded-lg text-[#B8E3E9] hover:bg-white/10 transition-colors"
            >
              <Menu size={24} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Slide-In Drawer + Backdrop */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenus}
              className="fixed inset-0 bg-[#041214]/70 backdrop-blur-xs"
            />

            {/* Slide-In Panel */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25, ease: "easeOut" }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-xs bg-[#0B2E33] dark:bg-[#06181B] border-l border-[#4F7C82]/35 shadow-2xl flex flex-col justify-between overflow-y-auto"
            >
              <div>
                {/* Drawer Header */}
                <div className="flex items-center justify-between px-5 py-4 border-b border-[#4F7C82]/30">
                  <Link
                    to="/"
                    onClick={closeMenus}
                    className="flex items-center gap-2.5"
                  >
                    <img
                      src="/logo.png"
                      alt="Sofotonic logo"
                      className="w-8 h-8 object-contain"
                    />
                    <span className="text-lg font-bold text-white">Sofotonic</span>
                  </Link>
                  <button
                    type="button"
                    onClick={closeMenus}
                    aria-label="Close navigation menu"
                    className="p-2 rounded-lg text-[#B8E3E9] hover:bg-white/10 transition-colors"
                  >
                    <X size={22} aria-hidden="true" />
                  </button>
                </div>

                {/* Drawer Links */}
                <div
                  onClick={(e) => {
                    if ((e.target as HTMLElement).closest("a")) closeMenus();
                  }}
                  className="px-4 py-5 space-y-1"
                >
                  <Link
                    to="/"
                    className={`block px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive("/")
                        ? "bg-white/10 text-[#B8E3E9]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    Home
                  </Link>

                  <Link
                    to="/about"
                    className={`block px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive("/about")
                        ? "bg-white/10 text-[#B8E3E9]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    About
                  </Link>

                  {/* Projects Accordion */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSubmenu((prev) =>
                          prev === "projects" ? null : "projects"
                        )
                      }
                      aria-expanded={mobileSubmenu === "projects"}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                        isActive("/projects")
                          ? "bg-white/10 text-[#B8E3E9]"
                          : "text-white hover:bg-white/5"
                      }`}
                    >
                      <span>Projects</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          mobileSubmenu === "projects" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileSubmenu === "projects" && (
                      <div className="mt-1 ml-3 pl-3 border-l border-[#4F7C82]/40 space-y-1">
                        <Link
                          to="/projects"
                          className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#B8E3E9] hover:bg-white/5"
                        >
                          All Projects
                        </Link>
                        {PROJECTS.map((project) => (
                          <Link
                            key={project.slug}
                            to={project.path}
                            className={`block px-3 py-2 rounded-lg text-sm ${
                              pathname === project.path
                                ? "text-[#B8E3E9] bg-white/10"
                                : "text-[#E6F4F6]/85 hover:bg-white/5"
                            }`}
                          >
                            {project.name}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Services Accordion */}
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setMobileSubmenu((prev) =>
                          prev === "services" ? null : "services"
                        )
                      }
                      aria-expanded={mobileSubmenu === "services"}
                      className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                        isActive("/services")
                          ? "bg-white/10 text-[#B8E3E9]"
                          : "text-white hover:bg-white/5"
                      }`}
                    >
                      <span>Services</span>
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-200 ${
                          mobileSubmenu === "services" ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {mobileSubmenu === "services" && (
                      <div className="mt-1 ml-3 pl-3 border-l border-[#4F7C82]/40 space-y-1">
                        <Link
                          to="/services"
                          className="block px-3 py-2 rounded-lg text-sm font-semibold text-[#B8E3E9] hover:bg-white/5"
                        >
                          All Services
                        </Link>
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            to={service.path}
                            className={`block px-3 py-2 rounded-lg text-sm ${
                              pathname === service.path
                                ? "text-[#B8E3E9] bg-white/10"
                                : "text-[#E6F4F6]/85 hover:bg-white/5"
                            }`}
                          >
                            {service.shortTitle}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>

                  <Link
                    to="/contact"
                    className={`block px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive("/contact")
                        ? "bg-white/10 text-[#B8E3E9]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    Contact
                  </Link>

                  <Link
                    to="/help"
                    className={`block px-3.5 py-2.5 rounded-lg text-base font-medium transition-colors ${
                      isActive("/help")
                        ? "bg-white/10 text-[#B8E3E9]"
                        : "text-white hover:bg-white/5"
                    }`}
                  >
                    Help
                  </Link>
                </div>
              </div>

              {/* Drawer Footer CTA */}
              <div className="p-5 border-t border-[#4F7C82]/30 space-y-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-between rounded-lg border border-[#4F7C82]/45 bg-white/5 px-4 py-2.5 text-sm font-medium text-[#E6F4F6] hover:bg-white/10 transition-colors"
                >
                  <span>Appearance</span>
                  <span className="inline-flex items-center gap-1.5 text-[#B8E3E9]">
                    {theme === "dark" ? (
                      <>
                        <Sun size={15} aria-hidden="true" /> Light Mode
                      </>
                    ) : (
                      <>
                        <Moon size={15} aria-hidden="true" /> Dark Mode
                      </>
                    )}
                  </span>
                </button>

                <Link
                  to="/started"
                  onClick={closeMenus}
                  className="block w-full text-center rounded-lg bg-[#B8E3E9] px-4 py-3 text-sm font-semibold text-[#0B2E33] hover:bg-white transition-colors"
                >
                  Get Started
                </Link>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
