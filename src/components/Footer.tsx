import { Link } from "react-router-dom";

const services = [
  {
    name: "Website Development",
    path: "/services/web-development",
  },
  {
    name: "Mobile App Development",
    path: "/services/mobile-app-development",
  },
  {
    name: "Graphic Design & Branding",
    path: "/services/branding-design",
  },
  {
    name: "Social Media Management",
    path: "/services/social-media-management",
  },
  {
    name: "Digital Marketing & SEO",
    path: "/services/digital-marketing-seo",
  },
  {
    name: "E-commerce Solutions",
    path: "/services/ecommerce-solutions",
  },
  {
    name: "WordPress & Shopify",
    path: "/services/wordpress-shopify",
  },

];


const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "All Services", path: "/services" },
  { name: "Projects", path: "/projects" },
  { name: "Contact", path: "/contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer relative bg-[#0B2E33] text-gray-300 pt-20 pb-10 overflow-hidden">
      {/* Subtle Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#B8E3E9]/10 blur-[180px]" />
      </div>

      {/* Top Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#B8E3E9]/30 to-transparent mb-16" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

        {/* Logo + Description */}
        <div className="lg:col-span-1">
          <Link to="/" className="flex items-center gap-3 mb-6">
            <img src="/logo1.png" alt="Sofotonic" className="w-12 h-12" />
            <span className="text-white font-bold text-2xl">Sofotonic</span>
          </Link>
          <p className="text-sm leading-relaxed text-gray-400">
            Sofotonic is Malik Tanveer's independent digital studio, building clear, responsive websites and useful digital products.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            Quick Links
          </h3>
          <ul className="space-y-4 text-sm">
            {quickLinks.map((link) => (
              <li key={link.path}>
                <Link
                  to={link.path}
                  className="hover:text-[#93B1B5] hover:pl-1 transition-all duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Our Services - Same as Navbar */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            Our Services
          </h3>
          <ul className="space-y-4 text-sm">
            {services.map((service) => (
              <li key={service.path}>
                <Link
                  to={service.path}
                  className="hover:text-[#93B1B5] hover:pl-1 transition-all duration-300"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-white text-xl font-semibold mb-6">
            Get in Touch
          </h3>
          <ul className="space-y-4 text-sm text-gray-400">
            <li>
              <span className="text-white">Email:</span>
              <br />
              <a href="mailto:mtanveerdev.33@gmail.com" className="hover:text-[#93B1B5] transition">
                mtanveerdev.33@gmail.com
              </a>
            </li>
            <li>
              <span className="text-white">Phone:</span>
              <br />
              <a href="tel:+923257048768" className="hover:text-[#93B1B5] transition">
                +92 325 7048768
              </a>
            </li>
            <li><span className="text-white">WhatsApp:</span><br /><a href="https://wa.me/923257048768" target="_blank" rel="noreferrer" className="hover:text-[#93B1B5] transition">Message Malik</a></li>
            <li>
              <span className="text-white">Location:</span>
              <br />
              Pakistan · Working remotely
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 mt-16 pt-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <p>
            © {new Date().getFullYear()} Sofotonic. All rights reserved.
          </p>
          <div className="flex gap-4 mt-5 text-sm">
            <a href="https://github.com/malaik-tanveer" target="_blank" rel="noreferrer" className="hover:text-[#B8E3E9]">GitHub</a>
            <a href="https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/" target="_blank" rel="noreferrer" className="hover:text-[#B8E3E9]">LinkedIn</a>
            <a href="https://tanveer-49ddc.web.app/" target="_blank" rel="noreferrer" className="hover:text-[#B8E3E9]">Portfolio</a>
          </div>
          <p className="mt-4 md:mt-0">
            Crafted with ❤️ by{" "}
            <span className="text-[#93B1B5] font-medium">
              Sofotonic
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
