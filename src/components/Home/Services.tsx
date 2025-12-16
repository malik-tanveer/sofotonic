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
    desc: "High-performance, scalable, and secure websites built with modern technologies like React, Next.js, Node.js to grow your business online.",
    icon: Code2,
    slug: "website-development",
  },
  {
    title: "Mobile App Development",
    desc: "Cross-platform (React Native, Flutter) and native apps with smooth UX, powerful performance, and seamless integration.",
    icon: Smartphone,
    slug: "mobile-app-development",
  },
  {
    title: "UI / UX Design",
    desc: "User-centered stunning designs using Figma that convert visitors into loyal customers with intuitive interfaces.",
    icon: Palette,
    slug: "ui-ux-design",
  },
  {
    title: "Branding & Graphics",
    desc: "Complete brand identity – logos, business cards, social media kits, and design systems that make you stand out.",
    icon: Globe,
    slug: "branding-graphics",
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Result-driven strategies including SEO, Google Ads, social media marketing, and content to boost your visibility.",
    icon: Megaphone,
    slug: "digital-marketing-seo",
  },
  {
    title: "WordPress & Shopify",
    desc: "Custom WordPress themes, plugins & Shopify stores optimized for speed, conversions, and easy management.",
    icon: ShoppingCart,
    slug: "wordpress-shopify",
  },
];

const Services = () => {
  return (
    <section className="relative bg-[#0B2E33] text-white py-32 overflow-hidden">
      {/* Premium Background Image + Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow particles background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-cyan-400/15 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-5xl mx-auto mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8"
          >
            Our <span className="text-cyan-400">Services</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-gray-300 text-xl md:text-2xl leading-relaxed"
          >
            End-to-end digital solutions that combine cutting-edge technology, creative design, and growth-driven strategies to help your business dominate online.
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
                transition={{ duration: 0.8, delay: index * 0.15 }}
                whileHover={{ y: -16, scale: 1.05 }}
                className="group relative rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-lg
                           hover:border-cyan-400/60 transition-all duration-700
                           hover:shadow-[0_0_80px_rgba(56,189,248,0.5)] cursor-pointer"
              >
                {/* Inner Gradient Glow on Hover */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                {/* Icon */}
                <div className="mb-10 w-20 h-20 rounded-3xl bg-cyan-400/10 flex items-center justify-center
                                group-hover:bg-cyan-400 group-hover:scale-110 transition-all duration-700">
                  <Icon size={40} className="text-cyan-400 group-hover:text-[#0B2E33] transition-colors duration-700" />
                </div>

                {/* Title */}
                <h3 className="text-3xl font-bold mb-6 group-hover:text-cyan-300 transition-colors duration-500">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 text-lg leading-relaxed mb-10">
                  {service.desc}
                </p>

                {/* Read More */}
                <Link
                  to={`/services/${service.slug}`}
                  className="relative inline-flex items-center text-cyan-400 font-bold text-lg hover:text-cyan-200 transition-all duration-500"
                >
                  Read More
                  <svg className="ml-3 w-6 h-6 transition-transform duration-500 group-hover:translate-x-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="absolute inset-x-0 bottom-0 h-px bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                </Link>

                {/* Bottom Glow Line */}
                <div className="absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;