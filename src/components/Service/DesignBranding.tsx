import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Palette, Layers, Brush, Monitor, Smartphone } from "lucide-react";

export default function DesignBranding() {
  return (
    <section className="bg-[#0B2E33] text-white">

      {/* Hero Section */}
      <div className="py-24 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="w-16 h-16 rounded-2xl bg-[#B8E3E9]/20 flex items-center justify-center">
              <Palette size={36} className="text-[#B8E3E9]" />
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Graphic Design & UI/UX Branding
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We create <strong>powerful brand identities</strong> and <strong>user-centered designs</strong> 
            that make your business memorable and engaging. From logos, brand guidelines, and social media creatives 
            to intuitive interfaces and conversion-focused UI/UX — everything designed for 
            <span className="text-[#B8E3E9] font-semibold"> consistency, impact, and growth</span>.
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition-all duration-300"
          >
            Start Your Design Project
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex justify-center"
        >
          <img
            src="https://images.unsplash.com/photo-1558655146-d09347e92766?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Branding and UI/UX Design"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features */}
      <div className="py-24 bg-[#0A2730]">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Our Design Services?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            Strong branding and intuitive UI/UX design increase engagement, trust, and conversions.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Brush size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Creative Graphic Design</h3>
            <p className="text-gray-300 text-sm">
              Eye-catching logos, visuals, and brand graphics that stand out.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Layers size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Brand Identity</h3>
            <p className="text-gray-300 text-sm">
              Consistent branding across web, print, and social platforms.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Monitor size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Responsive UI/UX</h3>
            <p className="text-gray-300 text-sm">
              Interfaces optimized for mobile, tablet, and desktop users.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Smartphone size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">User-Centered Experience</h3>
            <p className="text-gray-300 text-sm">
              Intuitive navigation and seamless user flow for better engagement.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tools & Branding Assets */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Tools & Branding Assets We Deliver
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div className="bg-white/5 p-6 rounded-2xl">Figma</div>
          <div className="bg-white/5 p-6 rounded-2xl">Adobe XD</div>
          <div className="bg-white/5 p-6 rounded-2xl">Illustrator</div>
          <div className="bg-white/5 p-6 rounded-2xl">Photoshop</div>
          <div className="bg-white/5 p-6 rounded-2xl">Wireframing</div>
          <div className="bg-white/5 p-6 rounded-2xl">Prototyping</div>
          <div className="bg-white/5 p-6 rounded-2xl">Logo Design</div>
          <div className="bg-white/5 p-6 rounded-2xl">Brand Guidelines</div>
        </div>
      </div>

      {/* Process */}
      <div className="py-24 bg-[#0A2730]">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Design Process
          </h2>
          <p className="text-gray-300 text-lg">
            A clear and structured approach ensures your brand and UI/UX design deliver maximum impact.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Research & Strategy</h3>
            <p className="text-gray-300 text-sm">
              Understanding your brand, users, and market for informed design decisions.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Design & Prototype</h3>
            <p className="text-gray-300 text-sm">
              Crafting visual identity, UI, and clickable prototypes for testing.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Deliver & Scale</h3>
            <p className="text-gray-300 text-sm">
              Final assets delivered and optimized for brand consistency and growth.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Elevate Your Brand & Design?
        </h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start Your Design Project
        </Link>
      </div>

    </section>
  );
}
