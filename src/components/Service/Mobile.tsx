import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Smartphone, Code2, Monitor } from "lucide-react";

export default function Mobile() {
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
            <div className="w-16 h-16 rounded-2xl bg-[#B8E3E9]/20 flex items-center justify-center">
              <Smartphone size={36} className="text-[#B8E3E9]" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Mobile App Development
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We develop **high-performance, scalable, and secure mobile apps** for **iOS and Android** using <span className="text-[#B8E3E9] font-semibold">React Native, Flutter, and native technologies</span>.
            Optimized for **speed, UX, and seamless integration**.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition-all duration-300"
          >
            Start Your Mobile Project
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
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Mobile app development illustration"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features / Benefits */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Why Choose Our Mobile Services?</h2>
          <p className="text-gray-300 text-lg md:text-xl">
            We create apps that are **user-friendly, fast, and scalable**, helping your business grow in the mobile-first world.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Monitor size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Cross-Platform</h3>
            <p className="text-gray-300 text-sm">
              Apps for both iOS and Android using a single codebase.
            </p>
          </motion.div>
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Code2 size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Performance & Security</h3>
            <p className="text-gray-300 text-sm">
              Fast, reliable apps with secure API and backend integration.
            </p>
          </motion.div>
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Smartphone size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">User-Friendly UX/UI</h3>
            <p className="text-gray-300 text-sm">
              Intuitive designs that engage your users and boost retention.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Tech Stack We Use</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">React Native</div>
          <div className="bg-white/5 p-6 rounded-2xl">Flutter</div>
          <div className="bg-white/5 p-6 rounded-2xl">Swift / Kotlin</div>
          <div className="bg-white/5 p-6 rounded-2xl">Figma Design</div>
          <div className="bg-white/5 p-6 rounded-2xl">API Integration</div>
          <div className="bg-white/5 p-6 rounded-2xl">Push Notifications</div>
          <div className="bg-white/5 p-6 rounded-2xl">Analytics / Tracking</div>
          <div className="bg-white/5 p-6 rounded-2xl">App Store / Play Store Deployment</div>
        </div>
      </div>

      {/* Process */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Mobile App Development Process</h2>
          <p className="text-gray-300 text-lg">
            A step-by-step process ensures your mobile app is delivered on time, fully functional, and exceeds expectations.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Planning & Strategy</h3>
            <p className="text-gray-300 text-sm">
              Understand your app idea, audience, and core features.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Design & Development</h3>
            <p className="text-gray-300 text-sm">
              UI/UX design, coding, and testing on multiple devices.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Launch & Maintenance</h3>
            <p className="text-gray-300 text-sm">
              App store submission, performance monitoring, and updates.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Build Your Mobile App?</h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
        >
          Start Your Mobile Project
        </Link>
      </div>

    </section>
  );
}
