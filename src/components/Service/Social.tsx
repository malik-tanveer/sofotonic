import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Megaphone, BarChart3, Instagram, Calendar } from "lucide-react";

export default function Social() {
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
              <Megaphone size={36} className="text-[#B8E3E9]" />
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Social Media Management
          </h1>

          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We manage and grow your <strong>social media presence</strong> with strategic content,
            consistent posting, and data-driven campaigns.
            From Instagram to Facebook — everything optimized for
            <span className="text-[#B8E3E9] font-semibold"> engagement, reach, and conversions</span>.
          </p>

          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
          >
            Start Social Media Growth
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
            src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Social media management"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Why Choose Our Social Media Services?
          </h2>
          <p className="text-gray-300 text-lg md:text-xl">
            We help brands build trust, visibility, and loyal communities.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Instagram size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Content Creation</h3>
            <p className="text-gray-300 text-sm">
              High-quality posts, reels, and stories tailored to your brand.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <Calendar size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Consistent Posting</h3>
            <p className="text-gray-300 text-sm">
              Strategic scheduling to keep your audience engaged.
            </p>
          </motion.div>

          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition">
            <BarChart3 size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Analytics & Growth</h3>
            <p className="text-gray-300 text-sm">
              Data-driven insights to improve reach and conversions.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Platforms */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">
          Platforms We Manage
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">Instagram</div>
          <div className="bg-white/5 p-6 rounded-2xl">Facebook</div>
          <div className="bg-white/5 p-6 rounded-2xl">LinkedIn</div>
          <div className="bg-white/5 p-6 rounded-2xl">Twitter / X</div>
          <div className="bg-white/5 p-6 rounded-2xl">TikTok</div>
          <div className="bg-white/5 p-6 rounded-2xl">YouTube</div>
          <div className="bg-white/5 p-6 rounded-2xl">Ads Management</div>
          <div className="bg-white/5 p-6 rounded-2xl">Influencer Support</div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Grow on Social Media?
        </h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start Social Media Management
        </Link>
      </div>

    </section>
  );
}
