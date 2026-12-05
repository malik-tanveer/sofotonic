import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Search,
  Megaphone,
  BarChart3,
  TrendingUp,
} from "lucide-react";

export default function Marketing() {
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
              <TrendingUp size={36} className="text-[#B8E3E9]" />
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Digital Marketing & SEO
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We help businesses <strong>rank higher, attract traffic, and convert leads</strong>
            through smart SEO and performance-driven digital marketing.
            From Google search to paid ads — everything optimized for
            <span className="text-[#B8E3E9] font-semibold"> growth & ROI</span>.
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
          >
            Start Marketing Campaign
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
            src="https://images.unsplash.com/photo-1556761175-4b46a572b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Digital marketing and SEO"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Services */}
      <div className="py-24 ">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Digital Marketing Services
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            Complete marketing solutions designed to scale your business online.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Search size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">SEO Optimization</h3>
            <p className="text-gray-300 text-sm">
              Keyword research, on-page SEO, technical SEO, and backlinks.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Megaphone size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Paid Ads</h3>
            <p className="text-gray-300 text-sm">
              Google Ads & social ads focused on conversions and ROI.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <BarChart3 size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Analytics & Reporting</h3>
            <p className="text-gray-300 text-sm">
              Monthly reports, insights, and performance tracking.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Channels */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Marketing Channels We Use
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">Google Search</div>
          <div className="bg-white/5 p-6 rounded-2xl">Google Ads</div>
          <div className="bg-white/5 p-6 rounded-2xl">Social Media Ads</div>
          <div className="bg-white/5 p-6 rounded-2xl">Content Marketing</div>
          <div className="bg-white/5 p-6 rounded-2xl">Local SEO</div>
          <div className="bg-white/5 p-6 rounded-2xl">Email Marketing</div>
          <div className="bg-white/5 p-6 rounded-2xl">Conversion Tracking</div>
          <div className="bg-white/5 p-6 rounded-2xl">Retargeting</div>
        </div>
      </div>

      {/* Process */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our Marketing Process
          </h2>
          <p className="text-gray-300 text-lg">
            A proven framework to deliver measurable growth.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Research</h3>
            <p className="text-gray-300 text-sm">
              Market analysis, competitors, keywords, and audience targeting.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Execute</h3>
            <p className="text-gray-300 text-sm">
              SEO implementation, ads launch, and content publishing.
            </p>
          </div>

          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Optimize & Scale</h3>
            <p className="text-gray-300 text-sm">
              Continuous optimization to improve ROI and rankings.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Grow Your Business Online?
        </h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start Digital Marketing
        </Link>
      </div>

    </section>
  );
}
