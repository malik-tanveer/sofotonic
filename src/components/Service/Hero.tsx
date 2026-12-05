import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Code2,
  Smartphone,
  Palette,
  Megaphone,
  ShoppingCart,
} from "lucide-react";

const icons = [
  Code2,
  Smartphone,
  Palette,
  Megaphone,
  ShoppingCart,
];

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B2E33] pt-32 pb-24">
      
      {/* Soft Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B8E3E9]/20 blur-[140px]" />
      </div>

      {/* Floating Icons */}
      <div className="absolute inset-0 -z-10">
        {icons.map((Icon, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 0.15, y: -40 }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
            className="absolute text-[#B8E3E9]/30"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 18}%`,
            }}
          >
            <Icon size={60} />
          </motion.div>
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-6xl mx-auto px-6 text-center">

        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block mb-6 rounded-full border border-[#B8E3E9]/40 bg-[#B8E3E9]/10 px-6 py-2 text-sm font-semibold text-[#93B1B5]"
        >
          Our Services
        </motion.span>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-6 text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl"
        >
          Complete Digital Solutions <br />
          <span className="text-[#B8E3E9] drop-shadow-[0_0_20px_rgba(184,227,233,0.6)]">
            Built for Growth
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mb-12 max-w-3xl text-base text-gray-300 md:text-lg"
        >
          We help businesses grow with modern websites, mobile apps,
          branding, e-commerce solutions, and result-driven digital marketing.
          Everything you need — under one roof.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col items-center justify-center gap-5 sm:flex-row"
        >
          <Link
            to="/contact"
            className="rounded-full bg-[#B8E3E9] px-8 py-4 text-base font-semibold text-[#0B2E33] shadow-[0_0_40px_rgba(184,227,233,0.6)] transition hover:scale-105 hover:shadow-[0_0_60px_rgba(184,227,233,0.9)]"
          >
            Get Free Consultation
          </Link>

          {/* <Link
            to="#services"
            className="rounded-full border border-[#B8E3E9] px-8 py-4 text-base font-semibold text-[#B8E3E9] transition hover:bg-[#B8E3E9] hover:text-[#0B2E33] hover:shadow-[0_0_40px_rgba(184,227,233,0.6)]"
          >
            View All Services
          </Link> */}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
