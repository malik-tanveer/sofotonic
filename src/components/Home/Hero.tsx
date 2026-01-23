import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B2E33]">

      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1639322537228-f710d846310a"
          alt="Abstract digital background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/80" />
        <div className="absolute top-1/2 left-1/2 
                        -translate-x-1/2 -translate-y-1/2 
                        w-[600px] h-[600px] 
                        bg-cyan-400/10 rounded-full blur-[180px]" />
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 text-center z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-6 px-5 py-2 rounded-full
                     border border-cyan-400/30 bg-cyan-400/5
                     backdrop-blur-md text-cyan-300 text-sm font-medium"
        >
        Modern Digital Solutions
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          We Build{" "}
          <span className="text-cyan-400">Digital Experiences</span>
          <br />
          That Grow Your Business
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="max-w-2xl mx-auto text-gray-300 text-lg md:text-xl leading-relaxed mb-10"
        >
          High-quality web & app development, UI/UX design, branding,
          AI-powered frontends, and digital marketing — all in one place.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-5"
        >
          <Link
            to="/contact"
            className="relative px-8 py-4 rounded-full
                       bg-cyan-400 text-[#0B2E33] font-semibold
                       hover:scale-105 transition-transform duration-300
                       shadow-[0_0_40px_rgba(56,189,248,0.5)]"
          >
            Start Your Project
          </Link>

          <Link
            to="/services"
            className="px-8 py-4 rounded-full
                       border border-cyan-400/60 text-cyan-400 font-semibold
                       backdrop-blur-sm bg-white/5
                       hover:bg-cyan-400/10 hover:border-cyan-400 hover:scale-105
                       transition-all duration-300 shadow-[0_0_30px_rgba(56,189,248,0.3)]"
          >
            View Services
          </Link>
        </motion.div>
      </div>

    </section>
  );
};

export default Hero;
