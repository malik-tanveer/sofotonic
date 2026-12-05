import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronUp, Moon, Sun } from "lucide-react";

const services = [
  { name: "Website Development", slug: "services/web-development" },
  { name: "Mobile App Development", slug: "services/mobile-app-development" },
  { name: "Graphic Design & Branding", slug: "services/branding-design" },
  { name: "Social Media Management", slug: "services/social-media-management" },
  { name: "Digital Marketing & SEO", slug: "services/digital-marketing-seo" },
  { name: "E-commerce Solutions", slug: "services/ecommerce-solutions" },
  { name: "WordPress & Shopify", slug: "services/wordpress-shopify" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("sofotonic-theme") === "light" ? "light" : "dark";
  });
  const location = useLocation();

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    window.localStorage.setItem("sofotonic-theme", nextTheme);
  };

  // Active check for root paths and individual service slugs
  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    if (path === "/about") return location.pathname === "/about";
    if (path === "/contact") return location.pathname === "/contact";
    if (path === "/services") return location.pathname === "/services";
    
    // Check if current path matches any service slug
    return services.some(service => location.pathname === `/${service.slug}`);
  };

  const navLinkBase = "relative px-4 py-2 text-white font-medium transition-all duration-300";
  const activeStyle = "bg-white/10 rounded-lg ";

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.theme = theme;
      document.documentElement.classList.toggle("dark", theme === "dark");
    }
  }, [theme]);

  return (
<nav className="site-navbar fixed top-0 left-0 w-full z-50
bg-[#0B2E33]/95 backdrop-blur-lg
border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img src="/logo1.png" alt="Sofotonic" className="w-10 h-10 md:w-12 md:h-12" />
          <span className="text-white font-bold text-xl hidden md:block">Sofotonic</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          <Link
            to="/"
            className={`${navLinkBase} ${isActive("/") ? activeStyle : "hover:text-[#93B1B5]"}`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`${navLinkBase} ${isActive("/about") ? activeStyle : "hover:text-[#93B1B5]"}`}
          >
            About
          </Link>

          <Link to="/projects" className={`${navLinkBase} ${location.pathname === "/projects" ? activeStyle : "hover:text-[#B8E3E9]"}`}>Projects</Link>

          {/* Desktop Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDesktopServicesOpen(true)}
            onMouseLeave={() => setDesktopServicesOpen(false)}
          >
            <button className={`${navLinkBase} flex items-center gap-1 hover:text-[#93B1B5]`}>
              Services
            </button>

            <AnimatePresence>
              {desktopServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="site-nav-dropdown absolute top-12 left-1/2 -translate-x-1/2 w-80 bg-[#0F3A40]/95 backdrop-blur-md border border-white/10 rounded-2xl p-4"
                >
                  {/* Individual Services - Direct Clean URLs */}
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/${service.slug}`}
                      className="block px-6 py-3 rounded-lg text-gray-200 hover:bg-[#B8E3E9]/20 hover:text-white transition"
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className={`${navLinkBase} ${isActive("/contact") ? activeStyle : "hover:text-[#93B1B5]"}`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop Get Started */}
        <div className="hidden lg:flex items-center gap-3">
          <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="rounded-full border border-[#93B1B5]/40 p-3 text-[#B8E3E9] hover:bg-[#4F7C82]/30 transition">
            {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <Link
            to="/started"
            className="px-8 py-3 rounded-full border border-[#B8E3E9]/60
                       text-white hover:text-black font-semibold text-lg
                       transition-all duration-300
                       hover:bg-[#B8E3E9]"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
       <button type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="lg:hidden text-[#B8E3E9] mr-3">
         {theme === "dark" ? <Sun size={22} /> : <Moon size={22} />}
       </button>
       <button
        onClick={() => setMobileOpen(!mobileOpen)}
         className="lg:hidden relative z-[60] text-white
             transition-all duration-300
             hover:scale-110
             hover:drop-shadow-[0_0_12px_rgba(184,227,233,0.9)]">
              {mobileOpen ? (
                <X size={32} className="transition-transform duration-300 rotate-90"/>
              ) : (
              <Menu
              size={32} className="transition-transform duration-300"/>
              )}
              </button>


      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
  {mobileOpen && (
    <>
      {/* Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={() => setMobileOpen(false)}
        className="
          fixed inset-0
          h-[100dvh]
          bg-[#0B2E33]/90
          backdrop-blur-sm
          z-40
          lg:hidden
        "
      />

      {/* Sidebar */}
<motion.div
  initial={{ x: "-100%" }}
  animate={{ x: 0 }}
  exit={{ x: "-100%" }}
  transition={{ duration: 0.4, ease: "easeInOut" }}
  className="site-nav-drawer
    fixed inset-y-0 left-0
    w-[85vw] max-w-[320px]
    h-[100dvh]
    bg-[#0B2E33]/98
    backdrop-blur-xl
    border-r border-[#B8E3E9]/20
    z-50
    px-6
    pt-6
    pb-8
    lg:hidden
    overflow-y-auto
    
  "
>

        {/* Header */}
        <div className="flex items-center justify-between mb-12 mt-4">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3"
          >
            <img src="/logo1.png" alt="Sofotonic" className="w-12 h-12" />
            <span className="text-white font-bold text-2xl">
              Sofotonic
            </span>
          </Link>

          {/* Close Button */}
        </div>

        {/* Links */}
        <div className="flex flex-col gap-6 text-lg">
          <button type="button" onClick={toggleTheme} className="flex items-center gap-3 self-start rounded-full border border-[#93B1B5]/40 px-4 py-2 text-sm text-[#B8E3E9]">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            Switch to {theme === "dark" ? "light" : "dark"} mode
          </button>
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`py-3 ${
              isActive("/") ? "text-[#B8E3E9] font-bold" : "text-gray-300"
            } hover:text-white transition`}
          >
            Home
          </Link>

          <Link
            to="/about"
            onClick={() => setMobileOpen(false)}
            className={`py-3 ${
              isActive("/about") ? "text-[#B8E3E9] font-bold" : "text-gray-300"
            } hover:text-white transition`}
          >
            About
          </Link>

          <Link to="/projects" onClick={() => setMobileOpen(false)} className={`py-3 ${location.pathname === "/projects" ? "text-[#B8E3E9] font-bold" : "text-gray-300"} hover:text-white transition`}>Projects</Link>

          {/* Services Dropdown */}
          <div>
            <button
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between py-3 text-left text-gray-300 hover:text-white transition"
            >
              <span
                className={
                  isActive("/services") ||
                  services.some(
                    (s) => location.pathname === `/${s.slug}`
                  )
                    ? "text-[#B8E3E9] font-bold"
                    : ""
                }
              >
                Services
              </span>
              {mobileServicesOpen ? (
                <ChevronUp size={20} />
              ) : (
                <ChevronDown size={20} />
              )}
            </button>

            <AnimatePresence>
              {mobileServicesOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="ml-4 mt-2 flex flex-col gap-3 overflow-hidden"
                >
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/${service.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="text-gray-400 hover:text-[#93B1B5] py-2 transition"
                    >
                      {service.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            onClick={() => setMobileOpen(false)}
            className={`py-3 ${
              isActive("/contact")
                ? "text-[#B8E3E9] font-bold"
                : "text-gray-300"
            } hover:text-white transition`}
          >
            Contact
          </Link>

          {/* CTA */}
          <Link
            to="/started"
            className="px-8 py-3 rounded-full border border-[#B8E3E9]/60
                       text-white hover:text-black font-semibold text-lg
                       transition-all duration-300
                       hover:bg-[#B8E3E9]"
          >
            Get Started
          </Link>
        </div>
      </motion.div>
    </>
  )}
</AnimatePresence>

    </nav>
  );
}
