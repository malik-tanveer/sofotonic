import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
  "Web Development",
  "UI / UX Design",
  "Social Media Marketing",
  "Branding",
  "SEO Optimization",
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center">
        
        {/* Logo - Left */}
        <div className="flex-shrink-0">
          <img
            src="/logo-simple.png"
            alt="Sofotonic"
            className="w-10 h-10"
          />
        </div>

        {/* Center Menu */}
        <div className="flex-1 flex justify-center">
          <ul className="flex gap-10 text-white font-[Poppins] text-sm tracking-wide">
            
            <li className="hover:text-teal-300 transition">
              <a href="/">Home</a>
            </li>

            <li className="hover:text-teal-300 transition">
              <a href="/about">About</a>
            </li>

            {/* Services Dropdown */}
            <li
              className="relative"
              onMouseEnter={() => setOpen(true)}
              onMouseLeave={() => setOpen(false)}
            >
              <span className="cursor-pointer hover:text-teal-300 transition">
                Services
              </span>

              <AnimatePresence>
                {open && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.25 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 w-56 bg-[#0B2E33]/90 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl overflow-hidden"
                  >
                    <ul className="py-2">
                      {services.map((item, index) => (
                        <li
                          key={index}
                          className="px-5 py-2 text-sm text-white hover:bg-white/10 hover:text-teal-300 transition cursor-pointer"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>

            <li className="hover:text-teal-300 transition">
              <a href="/contact">Contact</a>
            </li>

          </ul>
        </div>
      </div>
    </nav>
  );
}
