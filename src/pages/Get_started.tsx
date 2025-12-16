import { motion } from "framer-motion";

const Get_started = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B2E33]">
      {/* Premium Background Glow + Subtle Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-cyan-400/15 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-5xl mx-auto px-6 text-center">
        {/* Main Title - Sofotonic */}
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-7xl md:text-8xl lg:text-9xl font-extrabold text-white mb-12"
        >
          <span className="text-cyan-400 drop-shadow-[0_0_50px_rgba(56,189,248,0.9)]">
            Sofotonic
          </span>
        </motion.h1>

        {/* Subtitle Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto"
        >
          Get_started Sofotonic
        </motion.p>
      </div>
    </section>
  );
};

export default Get_started;