import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0B2E33]">
      {/* Premium Background Glow + Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[800px] bg-cyan-400/15 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto px-6 w-full">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Get in <span className="text-cyan-400">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 leading-relaxed"
          >
            Have a project in mind? Let's talk about how we can help bring your digital vision to life.
          </motion.p>
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 p-10 md:p-16 shadow-[0_0_60px_rgba(56,189,248,0.2)]"
        >
          <form className="space-y-8">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-500"
                required
              />
            </div>

            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-500"
                required
              />
            </div>

            <div>
              <textarea
                rows={6}
                placeholder="Tell us about your project..."
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:shadow-[0_0_20px_rgba(56,189,248,0.3)] transition-all duration-500 resize-none"
                required
              />
            </div>

            <div className="text-center">
              <button
                type="submit"
                className="group relative px-12 py-5 rounded-full bg-cyan-400 text-[#0B2E33] font-bold text-xl
                           overflow-hidden transition-all duration-700
                           shadow-[0_0_60px_rgba(56,189,248,0.7)]
                           hover:shadow-[0_0_90px_rgba(56,189,248,1)] hover:scale-110"
              >
                <span className="relative z-10">Send Message</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-30 transition-opacity duration-700" />
              </button>
            </div>
          </form>
        </motion.div>

        {/* Optional Extra Info */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-12 text-gray-400 text-lg"
        >
          Or email us directly at: <span className="text-cyan-300 font-medium">hello@sofotonic.com</span>
        </motion.p>
      </div>
    </section>
  );
};

export default Contact;