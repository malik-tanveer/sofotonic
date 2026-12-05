import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  CreditCard,
  Package,
  BarChart3,
} from "lucide-react";

export default function Ecommerce() {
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
              <ShoppingCart size={36} className="text-[#B8E3E9]" />
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Ecommerce Solutions
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We build <strong>high-converting ecommerce stores</strong> that are fast,
            secure, and easy to manage.
            From product listings to checkout — everything optimized for
            <span className="text-[#B8E3E9] font-semibold"> sales, scalability & growth</span>.
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
          >
            Start Ecommerce Project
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
            src="https://images.unsplash.com/photo-1515169067865-5387ec356754?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Ecommerce website development"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Our Ecommerce Solutions?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            Everything you need to sell online — built the right way.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <CreditCard size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Secure Payments</h3>
            <p className="text-gray-300 text-sm">
              Stripe, PayPal, local gateways & secure checkout flows.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Package size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Product Management</h3>
            <p className="text-gray-300 text-sm">
              Easy product uploads, inventory, and order management.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <BarChart3 size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Sales Optimization</h3>
            <p className="text-gray-300 text-sm">
              Conversion-focused UX, analytics, and performance tracking.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Platforms */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Ecommerce Platforms We Work With
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">Shopify</div>
          <div className="bg-white/5 p-6 rounded-2xl">WooCommerce</div>
          <div className="bg-white/5 p-6 rounded-2xl">Custom React Store</div>
          <div className="bg-white/5 p-6 rounded-2xl">Headless Commerce</div>
          <div className="bg-white/5 p-6 rounded-2xl">Payment Integration</div>
          <div className="bg-white/5 p-6 rounded-2xl">Shipping Setup</div>
          <div className="bg-white/5 p-6 rounded-2xl">SEO for Products</div>
          <div className="bg-white/5 p-6 rounded-2xl">Store Maintenance</div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Launch Your Online Store?
        </h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start Ecommerce Business
        </Link>
      </div>

    </section>
  );
}
