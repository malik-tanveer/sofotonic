import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="home-cta relative py-28 bg-[#0B2E33] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600"
          alt="Tech background"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="home-image-overlay absolute inset-0 bg-[#0B2E33]/80" />
      </div>

      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight"
        >
          Let’s Build Something
          <br />
          <span className="text-[#B8E3E9]">Powerful Together</span>
        </motion.h2>

        {/* Text */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-14"
        >
          We help brands grow with modern websites, mobile apps, SEO and
          digital marketing that actually converts.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          {/* Primary CTA */}
          <Link
            to="/contact"
            className="px-10 py-5 rounded-full bg-[#B8E3E9]
                       font-semibold text-lg
                       transition-all duration-300
                       hover:bg-syan-300 "
          >
            Start Your Project
          </Link>

          {/* Secondary CTA */}
          <Link
            to="/services"
            className="px-10 py-5 rounded-full border border-[#B8E3E9]/60
                       text-white hover:text-black font-semibold text-lg
                       transition-all duration-300
                       hover:bg-[#B8E3E9] "
          >
            View Our Services
          </Link>
        </motion.div>

        {/* Trust Line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-sm text-gray-400"
        >
          One point of contact from your first message through delivery.
        </motion.p>
      </div>
    </section>
  );
};

export default CTA;
