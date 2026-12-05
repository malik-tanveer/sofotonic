import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="relative py-20 md:py-28 lg:py-36 bg-[#0B2E33] overflow-hidden">
      {/* Simple Clean Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] md:w-[1000px] md:h-[1000px] bg-[#B8E3E9]/10 rounded-full blur-[200px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Get in <span className="text-[#B8E3E9]">Touch</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-10"
        >
          Have a project in mind? Questions about our services? We're here to help. 
          Drop us a message and let's start building something amazing together.
        </motion.p>

        {/* CTA Button - Scroll to Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <button
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
className="px-10 py-5 rounded-full border border-[#B8E3E9]/60
                       text-white hover:text-black font-semibold text-lg
                       transition-all duration-300
                       hover:scale-105 transition-all duration-500
                       hover:shadow-[0_0_90px_rgba(184,227,233,1)]
                       hover:bg-[#B8E3E9]"          >
            Send us a Message
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;