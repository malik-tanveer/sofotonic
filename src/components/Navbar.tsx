import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, ChevronUp } from "lucide-react";

const services = [
  { name: "Website Development", slug: "web" },
  { name: "Mobile App Development", slug: "mobile" },
  { name: "UI / UX Design", slug: "design" },
  { name: "Graphic Design & Branding", slug: "branding" },
  { name: "Social Media Management", slug: "social" },
  { name: "Digital Marketing & SEO", slug: "marketing" },
  { name: "E-commerce Solutions", slug: "ecommerce" },
  { name: "WordPress & Shopify", slug: "cms" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();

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
  const activeStyle = "bg-white/10 rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.15)]";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B2E33]/95 backdrop-blur-lg border-b border-white/10">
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
            className={`${navLinkBase} ${isActive("/") ? activeStyle : "hover:text-cyan-300"}`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`${navLinkBase} ${isActive("/about") ? activeStyle : "hover:text-cyan-300"}`}
          >
            About
          </Link>

          {/* Desktop Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setDesktopServicesOpen(true)}
            onMouseLeave={() => setDesktopServicesOpen(false)}
          >
            <button className={`${navLinkBase} flex items-center gap-1 hover:text-cyan-300`}>
              Services
            </button>

            <AnimatePresence>
              {desktopServicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-12 left-1/2 -translate-x-1/2 w-80 bg-[#0F3A40]/95 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl"
                >
                  {/* Individual Services - Direct Clean URLs */}
                  {services.map((service) => (
                    <Link
                      key={service.slug}
                      to={`/${service.slug}`}
                      className="block px-6 py-3 rounded-lg text-gray-200 hover:bg-cyan-400/20 hover:text-white transition"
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
            className={`${navLinkBase} ${isActive("/contact") ? activeStyle : "hover:text-cyan-300"}`}
          >
            Contact
          </Link>
        </div>

        {/* Desktop Get Started */}
        <div className="hidden lg:block">
          <Link
            to="/started"
            className="px-8 py-3 rounded-full bg-cyan-400 text-[#0B2E33] font-bold hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] transition-all duration-500"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white"
        >
          {mobileOpen ? <X size={32} /> : <Menu size={32} />}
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
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[#0B2E33]/95 backdrop-blur-sm z-40 lg:hidden"
            />

            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="fixed top-0 left-0 h-full w-80 bg-[#0B2E33] backdrop-blur-xl border-r border-white/10 z-50 p-8 lg:hidden shadow-2xl"
            >
              <div className="flex items-center justify-between mb-12 mt-6">
                <Link to="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-3">
                  <img src="/logo1.png" alt="Sofotonic" className="w-12 h-12" />
                  <span className="text-white font-bold text-2xl">Sofotonic</span>
                </Link>
              </div>

              <div className="flex flex-col gap-6 text-lg">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 ${isActive("/") ? "text-cyan-400 font-bold" : "text-gray-300"} hover:text-white transition`}
                >
                  Home
                </Link>

                <Link
                  to="/about"
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 ${isActive("/about") ? "text-cyan-400 font-bold" : "text-gray-300"} hover:text-white transition`}
                >
                  About
                </Link>

                {/* Mobile Services Expandable */}
                <div>
                  <button
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full flex items-center justify-between py-3 text-left text-gray-300 hover:text-white transition"
                  >
                    <span className={isActive("/services") || services.some(s => location.pathname === `/${s.slug}`) ? "text-cyan-400 font-bold" : ""}>
                      Services
                    </span>
                    {mobileServicesOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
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
                        {/* All Services */}
                        <Link
                          to="/services"
                          onClick={() => setMobileOpen(false)}
                          className="text-white font-semibold py-2 border-b border-white/10 pb-3"
                        >
                          ← All Services
                        </Link>

                        {/* Individual Services - Direct URLs */}
                        {services.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/${service.slug}`}
                            onClick={() => setMobileOpen(false)}
                            className="text-gray-400 hover:text-cyan-300 py-2 transition"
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
                  className={`py-3 ${isActive("/contact") ? "text-cyan-400 font-bold" : "text-gray-300"} hover:text-white transition`}
                >
                  Contact
                </Link>

                <Link
                  to="/started"
                  onClick={() => setMobileOpen(false)}
                  className="mt-8 px-8 py-4 rounded-full bg-cyan-400 text-[#0B2E33] font-bold text-center hover:bg-cyan-300 hover:shadow-[0_0_40px_rgba(56,189,248,0.8)] transition-all duration-500"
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