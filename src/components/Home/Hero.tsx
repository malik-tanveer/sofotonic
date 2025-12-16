import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B2E33]">
      {/* Background Image with Subtle Overlay Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-blue-digital-wave-glowing-particles-dark-background-ai-generative-341922993.jpg"
          alt="Abstract cyan glow background"
          className="w-full h-full object-cover"
        />
        {/* Dark Overlay + Extra Soft Glow */}
        <div className="absolute inset-0 bg-[#0B2E33]/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B2E33] via-transparent to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-400/10 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 text-center z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block mb-8 px-6 py-2 rounded-full border border-cyan-400/30 bg-cyan-400/5 backdrop-blur-md text-cyan-300 text-sm font-medium"
        >
          Modern Digital Solutions Agency
        </motion.div>

        {/* Heading - Simple & Clean */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          We Build <span className="text-cyan-400">Digital Experiences</span>
          <br />
          That Grow Your Business
        </motion.h1>

        {/* Description - Short & Professional */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="max-w-2xl mx-auto text-gray-300 text-lg leading-relaxed mb-12"
        >
          High-quality web & app development, UI/UX design, branding, and digital marketing –
          everything you need to scale online.
        </motion.p>

        {/* Buttons - Interactive with Glow */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            to="/contact"
            className="group relative px-8 py-4 rounded-full bg-cyan-400 text-[#0B2E33] font-semibold
                       transition-all duration-500 hover:scale-105
                       shadow-[0_0_40px_rgba(56,189,248,0.5)]
                       hover:shadow-[0_0_60px_rgba(56,189,248,0.8)]"
          >
            Get Started
            <span className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-500" />
          </Link>

          <Link
            to="/services"
            className="px-8 py-4 rounded-full border-2 border-cyan-400/60 text-cyan-400 font-semibold
                       backdrop-blur-sm bg-white/5
                       transition-all duration-500 hover:bg-cyan-400/10 hover:border-cyan-400
                       shadow-[0_0_30px_rgba(56,189,248,0.3)]
                       hover:shadow-[0_0_50px_rgba(56,189,248,0.5)] hover:scale-105"
          >
            View Services
          </Link>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-cyan-400/70"
      >
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  );
};

export default Hero;