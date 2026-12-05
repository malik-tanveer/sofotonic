import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function Not_found() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B2E33] px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg w-full text-center bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-10 shadow-[0_0_40px_rgba(184,227,233,0.15)]"
      >
        {/* Icon */}
        <motion.div
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          transition={{ repeat: Infinity, repeatType: "reverse", duration: 2 }}
          className="flex justify-center mb-6"
        >
          <div className="p-5 rounded-full bg-white/10 shadow-[0_0_25px_rgba(184,227,233,0.35)]">
            <AlertTriangle size={48} className="text-white" />
          </div>
        </motion.div>

        {/* 404 */}
        <h1 className="text-6xl font-extrabold text-white mb-3 tracking-wider">
          404
        </h1>

        {/* Text */}
        <p className="text-gray-300 text-lg mb-2">
          Page Not Found
        </p>
        <p className="text-gray-400 text-sm mb-8">
          Sorry, the page you’re looking for doesn’t exist or has been moved.
        </p>

        {/* Button */}
        <Link
          to="/"
          className="inline-block px-8 py-3 rounded-full text-[#0B2E33] font-semibold bg-white shadow-[0_0_20px_rgba(255,255,255,0.4)] hover:shadow-[0_0_35px_rgba(255,255,255,0.7)] transition"
        >
          Back to Home
        </Link>
      </motion.div>
    </div>
  );
}
