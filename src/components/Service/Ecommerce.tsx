import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";

export default function Ecommerce () {
  return (
    <section className="py-24 bg-[#0B2E33]">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left - Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-cyan-400/20 flex items-center justify-center">
              <Code2 size={36} className="text-cyan-400" />
            </div>
            <span className="text-cyan-400 font-semibold text-lg">01</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ecommerce site Development
          </h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            We build high-performance, scalable, and secure Ecommerce sites using modern technologies like React, Next.js, and Node.js. From landing pages to complex Ecoommerce apps — everything optimized for speed, SEO, and conversions.
          </p>
          <Link
            to="/Ecoommerce"
            className="inline-flex items-center text-cyan-400 font-bold text-lg hover:text-cyan-300 transition"
          >
            Learn More →
          </Link>
        </motion.div>

        {/* Right - Image / Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <div className="bg-gradient-to-br from-cyan-400/20 to-blue-600/20 rounded-3xl w-full h-96 flex items-center justify-center border border-cyan-400/30">
            <Code2 size={120} className="text-cyan-400/40" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}