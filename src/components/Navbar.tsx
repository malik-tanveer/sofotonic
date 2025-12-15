import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const services = [
  "Website Development",
  "Mobile App Development",
  "UI/UX Design",
  "Graphic Design & Branding",
  "Social Media Management",
  "Digital Marketing & SEO",
  "E-commerce Solutions",
  "WordPress & Shopify",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navLinkBase =
    "relative px-2 py-1 text-white text-[16px] font-medium transition-all duration-300";

  // const underline =
    // "after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full";

  const active =
    "after:w-full bg-white/10 rounded-md shadow-[0_0_15px_rgba(255,255,255,0.15)]";

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#0B2E33]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo1.png" alt="Sofotonic" className="w-11 h-11" />
        </Link>

        {/* Desktop Center Links */}
        <div className="hidden md:flex items-center gap-10 absolute left-1/2 -translate-x-1/2">

          <Link
            to="/"
            className={`${navLinkBase} ${
              isActive("/") ? active : ""
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`${navLinkBase} ${
              isActive("/about") ? active : ""
            }`}
          >
            About
          </Link>

          {/* Services */}
          <div
            className="relative"
            onMouseEnter={() => setServiceOpen(true)}
            onMouseLeave={() => setServiceOpen(false)}
          >
            <span
              className={`${navLinkBase} cursor-pointer ${
                isActive("/services") ? active : ""
              }`}
            >
              Services
            </span>

            <AnimatePresence>
              {serviceOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-9 left-1/2 -translate-x-1/2 w-64 bg-[#0F3A40] border border-white/10 rounded-xl p-3 shadow-[0_0_30px_rgba(0,0,0,0.4)]"
                >
                  {services.map((item) => (
                    <Link
                      key={item}
                      to="/services"
                      className="block px-4 py-2 rounded-md text-sm text-gray-300 hover:bg-white/10 hover:text-white transition"
                    >
                      {item}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link
            to="/contact"
            className={`${navLinkBase} ${
              isActive("/contact") ? active : ""
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Get Started */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="px-6 py-2 rounded-full border border-white text-white font-medium
            hover:bg-white hover:text-[#0B2E33]
            shadow-[0_0_20px_rgba(255,255,255,0.15)]
            transition-all"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Button */}
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 h-screen w-72 bg-[#0B2E33] border-r border-white/10 p-6 z-50"
          >
            <div className="flex flex-col gap-6 mt-10 text-white text-lg">

              <Link to="/" onClick={() => setOpen(false)} className="hover:underline">
                Home
              </Link>

              <Link to="/about" onClick={() => setOpen(false)} className="hover:underline">
                About
              </Link>

              <div>
                <p className="mb-2 font-semibold">Services</p>
                <div className="ml-3 flex flex-col gap-2 text-sm text-gray-300">
                  {services.map((item) => (
                    <Link
                      key={item}
                      to="/services"
                      onClick={() => setOpen(false)}
                      className="hover:text-white"
                    >
                      {item}
                    </Link>
                  ))}
                </div>
              </div>

              <Link to="/contact" onClick={() => setOpen(false)}>
                Contact
              </Link>

              <Link
                to="/contact"
                onClick={() => setOpen(false)}
                className="mt-6 text-center px-5 py-2 rounded-full border border-white"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
