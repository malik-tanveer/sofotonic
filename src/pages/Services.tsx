import { motion } from "framer-motion";
import { Link } from "react-router-dom";

// Hero
import Hero from "../components/Service/Hero";

// Individual Service Sections (tu ne alag files mein banaye honge)
import Mobile from "../components/Service/Mobile";
import Design from "../components/Service/Design";
import Branding from "../components/Service/Branding";
import Social from "../components/Service/Social";
import Marketing from "../components/Service/Marketing";
import Ecommerce from "../components/Service/Ecommerce";
import CMS from "../components/Service/CMS";
import Web from "../components/Service/Web";

const Services = () => {
  return (
    <>
      {/* 1. Hero  */}
      <Hero />

      {/* 2. Small Intro (Optional – agar chahiye to rakh, warna hata dena) */}
      <section className="py-20 bg-[#0B2E33]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed"
          >
            Explore our complete range of digital services designed to help your business thrive in the modern world.
          </motion.p>
        </div>
      </section>

      {/* 3. Individual Service Sections – One by One (Vertical Stack) */}
      <Web />
      <Mobile />
      <Design />
      <Branding />
      <Social />
      <Marketing />
      <Ecommerce />
      <CMS />

      <section className="relative py-28 md:py-36 overflow-hidden bg-[#0B2E33]">

        {/* Background Glow */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
      w-[900px] h-[600px] bg-cyan-400/15 blur-[200px] rounded-full"
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center">

          {/* Small Label */}
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6 px-6 py-2 rounded-full
      bg-cyan-400/10 border border-cyan-400/30
      text-cyan-300 text-sm font-semibold tracking-wide"
          >
            Let’s Work Together
          </motion.span>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-8"
          >
            Ready to Grow Your{" "}
            <span className="text-cyan-400 drop-shadow-[0_0_30px_rgba(56,189,248,0.9)]">
              Digital Presence?
            </span>
          </motion.h2>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto mb-14 leading-relaxed"
          >
            We help businesses build powerful websites, scalable applications,
            strong brands, and result-driven marketing strategies.
            Let’s turn your ideas into digital success.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            {/* Primary CTA */}
            <Link
              to="/contact"
              className="group relative px-10 py-5 rounded-full
        bg-gradient-to-r from-cyan-400 to-blue-500
        text-[#0B2E33] font-bold text-lg md:text-xl
        shadow-[0_0_70px_rgba(56,189,248,0.85)]
        hover:shadow-[0_0_120px_rgba(56,189,248,1)]
        hover:scale-105 transition-all duration-500 overflow-hidden"
            >
              <span className="relative z-10">Start Your Project</span>
              <div className="absolute inset-0 bg-white/30 opacity-0 group-hover:opacity-100 transition duration-500" />
            </Link>
          </motion.div>
        </div>
      </section>

    </>
  );
};

export default Services;