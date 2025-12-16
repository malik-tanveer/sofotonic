import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative py-32 overflow-hidden bg-[#0B2E33]">
      {/* Premium Background Image + Enhanced Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-cyan-400/20 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-10"
        >
          Ready to Transform Your
          <br />
          <span className="text-cyan-400 drop-shadow-[0_0_40px_rgba(56,189,248,0.9)]">
            Digital Presence?
          </span>
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-16"
        >
          At <span className="text-white font-bold">Sofotonic</span>, we create complete digital ecosystems —
          from <span className="text-cyan-300 font-semibold">Web & App Development</span> to{" "}
          <span className="text-cyan-300 font-semibold">Branding, SEO & Marketing</span>.
          Let's build something extraordinary together.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-8 justify-center items-center"
        >
          <Link
            to="/contact"
            className="group relative px-12 py-6 rounded-full bg-cyan-400 text-[#0B2E33] font-bold text-xl
                       overflow-hidden transition-all duration-700
                       shadow-[0_0_60px_rgba(56,189,248,0.7)]
                       hover:shadow-[0_0_90px_rgba(56,189,248,1)] hover:scale-110"
          >
            <span className="relative z-10">Start Your Project Today</span>
            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
          </Link>

          <Link
            to="/services"
            className="px-12 py-6 rounded-full border-2 border-cyan-400/60 text-cyan-400 font-bold text-xl
                       backdrop-blur-sm bg-white/5
                       transition-all duration-700 hover:bg-cyan-400 hover:text-[#0B2E33]
                       shadow-[0_0_40px_rgba(56,189,248,0.4)]
                       hover:shadow-[0_0_70px_rgba(56,189,248,0.8)] hover:scale-110"
          >
            Explore Our Services
          </Link>
        </motion.div>

        {/* Trust Line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="mt-16 text-lg text-gray-400"
        >
          Trusted by startups, scale-ups & established businesses worldwide
        </motion.p>
      </div>
    </section>
  );
};

export default CTA;