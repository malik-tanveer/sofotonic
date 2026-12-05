import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Code2, Monitor, Server, Globe } from "lucide-react";

export default function Web() {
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
              <Code2 size={36} className="text-[#B8E3E9]" />
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Web Development  Services</h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8 leading-relaxed">
            We build **high-performance, responsive, and secure websites** using modern technologies like <span className="text-[#B8E3E9] font-semibold">React, Next.js, and Node.js</span>.
            From landing pages to complex web apps — everything optimized for **SEO, speed, and conversions**.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition-all duration-300"
            >
            Start Your Web Project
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
            src="https://images.unsplash.com/photo-1612831455541-57906226b1bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
            alt="Web development illustration"
            className="rounded-3xl shadow-lg w-full max-w-md"
          />
        </motion.div>
      </div>

      {/* Features / Benefits */}
      <div className="py-24">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Why Choose Our Web Services?</h2>
          <p className="text-gray-300 text-lg md:text-xl">
            We create websites that not only look stunning but also perform flawlessly to help your business grow online.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Monitor size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Responsive Design</h3>
            <p className="text-gray-300 text-sm">
              Websites that adapt perfectly to mobile, tablet, and desktop.
            </p>
          </motion.div>
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Server size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">Fast & Secure</h3>
            <p className="text-gray-300 text-sm">
              Optimized for speed, performance, and secure backend integration.
            </p>
          </motion.div>
          <motion.div className="bg-white/5 p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-500">
            <Globe size={48} className="mx-auto mb-4 text-[#B8E3E9]" />
            <h3 className="text-xl font-bold mb-2">SEO Optimized</h3>
            <p className="text-gray-300 text-sm">
              Built with SEO best practices to rank higher and attract more visitors.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Tech Stack */}
      <div className="py-24 max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Tech Stack We Use</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="bg-white/5 p-6 rounded-2xl">React.js</div>
          <div className="bg-white/5 p-6 rounded-2xl">Next.js</div>
          <div className="bg-white/5 p-6 rounded-2xl">Node.js</div>
          <div className="bg-white/5 p-6 rounded-2xl">Tailwind CSS</div>
          <div className="bg-white/5 p-6 rounded-2xl">SEO Optimization</div>
          <div className="bg-white/5 p-6 rounded-2xl">Figma Design</div>
          <div className="bg-white/5 p-6 rounded-2xl">API Integration</div>
          <div className="bg-white/5 p-6 rounded-2xl">CMS Solutions</div>
        </div>
      </div>

      {/* Process */}
      <div className="py-24 ">
        <div className="max-w-6xl mx-auto px-6 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Web Development Process</h2>
          <p className="text-gray-300 text-lg">
            A structured approach to ensure your website is delivered on time, fully functional, and exceeds expectations.
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-12 text-center">
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Planning</h3>
            <p className="text-gray-300 text-sm">
              Understanding your business goals, audience, and website requirements.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Design & Development</h3>
            <p className="text-gray-300 text-sm">
              Crafting UI/UX designs and developing using the best practices.
            </p>
          </div>
          <div className="bg-white/5 p-8 rounded-3xl">
            <h3 className="text-xl font-bold mb-2">Launch & Optimize</h3>
            <p className="text-gray-300 text-sm">
              Deployment, monitoring, and continuous optimization for performance.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-24 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Build Your Website?</h2>
        <Link
          to="/contact"
          className="inline-block px-10 py-5 bg-[#B8E3E9] text-[#0B2E33] font-bold rounded-full text-lg hover:bg-[#93B1B5] transition"
          >
          Start Your Web Project Today
        </Link>
      </div>

    </section>
  );
}
