import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B2E33] pt-32 pb-28">

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 
          w-[900px] h-[600px] bg-cyan-400/20 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center">

        {/* Small Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-block mb-6 px-6 py-2 rounded-full 
            bg-cyan-400/10 border border-cyan-400/40 
            text-cyan-300 text-sm md:text-base font-semibold"
        >
          About Sofotonic
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
        >
          We Build <span className="text-cyan-400 drop-shadow-[0_0_35px_rgba(56,189,248,0.9)]">
            Digital Experiences
          </span>{" "}
          That Grow Businesses
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="text-lg md:text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed mb-12"
        >
          Sofotonic is a full-service digital agency delivering powerful solutions
          in web development, mobile apps, UI/UX design, branding, e-commerce,
          and digital marketing — all focused on real business results.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link
            to="/service"
            className="group relative px-10 py-5 rounded-full 
              bg-gradient-to-r from-cyan-400 to-blue-500 
              text-[#0B2E33] font-bold text-lg
              shadow-[0_0_70px_rgba(56,189,248,0.9)]
              hover:shadow-[0_0_110px_rgba(56,189,248,1)]
              hover:scale-105 transition-all duration-500 overflow-hidden"
          >
            <span className="relative z-10">Explore Our Services</span>
            <div className="absolute inset-0 bg-white/30 opacity-0 group-hover:opacity-100 transition duration-500" />
          </Link>
<Link
            to="/contact"
            className="px-10 py-5 rounded-full border border-cyan-400/60
                       text-white hover:text-black font-semibold text-lg
                       transition-all duration-300
                       hover:scale-105 transition-all duration-500
                       hover:shadow-[0_0_90px_rgba(56,189,248,1)]
                       hover:bg-cyan-400"
          >
          Contact Us →
          </Link>
          {/* <Link
            className="px-10 py-5 rounded-full 
              border-2 border-cyan-400 
              text-cyan-400 font-semibold text-lg
              bg-white/5 backdrop-blur-md
              hover:bg-cyan-400 hover:text-[#0B2E33]
          >
          </Link> */}
        </motion.div>
      </div>
    </section>
  );
};

export default AboutHero;
