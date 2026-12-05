import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  // Wordpress,
  ShoppingBag,
  ShieldCheck,
  Globe,
  Gauge,
} from "lucide-react";

export default function CMS() {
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
              <Globe size={36} className="text-[#B8E3E9]" />
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            WordPress & Shopify Development
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We build <strong>custom WordPress & Shopify websites</strong> that are fast,
            secure, and easy to manage.
            Perfect for businesses that want flexibility, scalability, and
            <span className="text-[#B8E3E9] font-semibold"> high conversions</span>.
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
          >
            Start CMS Project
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
            src="https://images.unsplash.com/photo-1547658719-da2b51169166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="WordPress and Shopify development"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Our CMS Solutions?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            Powerful platforms built for performance, growth, and ease of use.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Gauge size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Fast Performance</h3>
            <p className="text-gray-300 text-sm">
              Optimized loading speed and smooth user experience.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <ShieldCheck size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Secure & Reliable</h3>
            <p className="text-gray-300 text-sm">
              Secure setup, backups, and protection from threats.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <ShoppingBag size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Easy Management</h3>
            <p className="text-gray-300 text-sm">
              Simple dashboards to manage content, products, and orders.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Platforms */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Platforms We Specialize In
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">WordPress</div>
          <div className="bg-white/5 p-6 rounded-2xl">Shopify</div>
          <div className="bg-white/5 p-6 rounded-2xl">WooCommerce</div>
          <div className="bg-white/5 p-6 rounded-2xl">Custom Themes</div>
          <div className="bg-white/5 p-6 rounded-2xl">Plugin Development</div>
          <div className="bg-white/5 p-6 rounded-2xl">Payment Integration</div>
          <div className="bg-white/5 p-6 rounded-2xl">SEO Setup</div>
          <div className="bg-white/5 p-6 rounded-2xl">Maintenance & Support</div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Build with WordPress or Shopify?
        </h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start CMS Development
        </Link>
      </div>

    </section>
  );
}
