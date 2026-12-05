import { motion } from "framer-motion";
import { Shield, Zap, Users, Target } from "lucide-react";

const values = [
  {
    icon: Shield,
    title: "Trust & Transparency",
    desc: "We believe in honest communication, clear processes, and building long-term trust with our clients."
  },
  {
    icon: Zap,
    title: "Quality & Performance",
    desc: "Every product we deliver is optimized for speed, security, scalability, and real-world performance."
  },
  {
    icon: Users,
    title: "Client-Centered Approach",
    desc: "Your goals become our goals. We align every decision with your business objectives and growth."
  },
  {
    icon: Target,
    title: "Results That Matter",
    desc: "We focus on measurable outcomes — not just good-looking designs, but solutions that deliver ROI."
  }
];

const Values = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Values
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            These core values guide how we work, communicate, and deliver
            exceptional digital experiences.
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg hover:bg-[#B8E3E9]/10 transition"
              >
                <div className="mb-4">
                  <Icon
                    size={32}
                    className="text-[#B8E3E9] group-hover:scale-110 transition"
                  />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Values;
