import { motion } from "framer-motion";
import {
  Code2,
  Smartphone,
  Palette,
  Globe,
  Megaphone,
  ShoppingCart,
} from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Website Development",
    desc: "High-performance, scalable, and secure websites built with modern technologies to grow your business online.",
    icon: Code2,
    slug: "web",
    skills: ["React", "Next.js", "Node.js", "Tailwind"],
  },
  {
    title: "Mobile App Development",
    desc: "Cross-platform and native mobile apps with smooth UX and powerful performance.",
    icon: Smartphone,
    slug: "mobile",
    skills: ["React Native", "Flutter", "Android", "iOS"],
  },
  {
    title: "UI / UX Design",
    desc: "User-centered, conversion-focused designs crafted for clarity and engagement.",
    icon: Palette,
    slug: "design",
    skills: ["Figma", "Wireframes", "Prototypes", "UX Research"],
  },
  {
    title: "Branding & Graphics",
    desc: "Complete brand identity systems that build recognition, trust, and authority.",
    icon: Globe,
    slug: "branding",
    skills: ["Logo Design", "Brand Kit", "Social Media", "Guidelines"],
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Data-driven marketing strategies to increase visibility, traffic, and conversions.",
    icon: Megaphone,
    slug: "marketing",
    skills: ["SEO", "Google Ads", "Content", "Analytics"],
  },
  {
    title: "Ecommerce Solutions",
    desc: "High-converting ecommerce stores optimized for speed, UX, and growth.",
    icon: ShoppingCart,
    slug: "ecommerce",
    skills: ["Shopify", "WooCommerce", "Payments", "Optimization"],
  },
];

const Services = () => {
  return (
    <section className="relative bg-[#0B2E33] text-white py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600"
          alt="tech background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/70" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-cyan-400/20 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-5xl mx-auto mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8"
          >
            Our <span className="text-cyan-400">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-gray-300 text-xl md:text-2xl leading-relaxed"
          >
            End-to-end digital solutions designed to build, grow, and scale
            successful online businesses.
          </motion.p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.12 }}
                whileHover={{ y: -12 }}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-lg
                           hover:border-cyan-400/60 transition-all duration-700
                           hover:shadow-[0_0_80px_rgba(56,189,248,0.45)]"
              >
                {/* Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Icon */}
                <div className="mb-8 w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center
                                group-hover:bg-cyan-400 transition-all duration-700">
                  <Icon className="w-8 h-8 text-cyan-400 group-hover:text-[#0B2E33]" />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold mb-4 group-hover:text-cyan-300 transition">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed mb-6">
                  {service.desc}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {service.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-sm font-semibold
                                 bg-cyan-400/10 text-cyan-300 border border-cyan-400/20"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Link */}
                <Link
                  to={`/${service.slug}`}
                  className="inline-flex items-center text-cyan-400 font-bold text-lg hover:text-cyan-200 transition"
                >
                  View Service
                  <svg
                    className="ml-3 w-6 h-6 transition-transform duration-500 group-hover:translate-x-2"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* View All Services Button */}
        <div className="mt-28 text-center">
          <Link
            to="/service"
            className="inline-flex items-center justify-center px-12 py-5
                       rounded-full bg-cyan-400 text-[#0B2E33]
                       font-bold text-xl hover:bg-cyan-300 transition-all
                       shadow-[0_0_40px_rgba(56,189,248,0.6)]"
          >
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
