import { Link } from "react-router-dom";

const services = [
  { name: "Website Development", path: "/web" },
  { name: "Mobile App Development", path: "/mobile" },
  { name: "UI / UX Design", path: "/uiux" },
  { name: "Branding & Graphics", path: "/branding" },
  { name: "Digital Marketing & SEO", path: "/marketing" },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#0B2E33] text-gray-300 pt-20">

  {/* Page → Footer Divider */}
  <div className="w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent mb-12" />

  {/* Glow background */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-400/10 blur-[140px]" />
  </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-14">

        {/* Logo + Description */}
        <div>
          <img
            src="/complete_logo.png"
            alt="Sofotonic"
            className="w-44 mb-5 drop-shadow-[0_0_25px_rgba(56,189,248,0.35)]"
          />
          <p className="text-sm leading-relaxed text-gray-400">
            Sofotonic is a modern IT solutions company delivering
            high-quality web development, design, branding, and
            digital marketing services to grow your business online.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            {["/", "/about", "/services", "/contact"].map((path, i) => (
              <li key={i}>
                <Link
                  to={path}
                  className="hover:text-white hover:pl-1 transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                >
                  {["Home", "About Us", "Services", "Contact"][i]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Our Services
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            {services.map((service) => (
              <li key={service.name}>
                <Link
                  to={service.path}
                  className="hover:text-white transition-all duration-300 hover:drop-shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm text-gray-400">
            <li>Email: info@sofotonic.com</li>
            <li>Phone: +92 300 0000000</li>
            <li>Location: Pakistan</li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Sofotonic. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Designed & Developed by{" "}
            <span className="text-white drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]">
              Sofotonic
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
