import { motion } from "framer-motion";
import { Sparkles, Rocket, Layers } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "The Beginning",
    desc: "Sofotonic started with a clear vision — to build modern, reliable, and growth-focused digital solutions for businesses."
  },
  {
    icon: Layers,
    title: "What We Do",
    desc: "From web & app development to UI/UX, branding, AI-driven frontend, and digital marketing — we provide complete digital services."
  },
  {
    icon: Rocket,
    title: "Where We're Going",
    desc: "We are focused on continuous learning, innovation, and long-term partnerships to grow alongside our clients."
  }
];

const Story = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-cyan-400/10 rounded-full blur-[180px]" />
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
            Our Story
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            Sofotonic was founded just{" "}
            <span className="text-cyan-400 font-semibold">6 months ago</span>{" "}
            with a simple but powerful goal — to help businesses build strong
            digital identities and grow in the online world.
          </p>
        </motion.div>

        {/* Story Content */}
        <div className="grid md:grid-cols-3 gap-8">
          {highlights.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg hover:bg-cyan-400/10 transition"
              >
                <Icon size={32} className="text-cyan-400 mb-4" />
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

        {/* Bottom Paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 max-w-4xl mx-auto text-center"
        >
          <p className="text-gray-300 text-lg leading-relaxed">
            Although we are a young agency, our focus is clear — delivering
            high-quality development, creative design, intelligent AI-driven
            experiences, and result-oriented digital marketing. We believe
            growth comes from trust, consistency, and real results.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
