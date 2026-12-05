import { motion } from "framer-motion";
import { Sparkles, Rocket, Layers } from "lucide-react";

const highlights = [
  {
    icon: Sparkles,
    title: "Independent by Design",
    desc: "Sofotonic is Malik Tanveer's independent studio for clear communication and practical digital work."
  },
  {
    icon: Layers,
    title: "What Malik Builds",
    desc: "Websites, mobile apps, UI/UX, branding, online stores, and digital marketing services shaped around each project."
  },
  {
    icon: Rocket,
    title: "How Malik Works",
    desc: "Direct collaboration, straightforward updates, and a focus on building a solution that fits the client's goals."
  }
];

const Story = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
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
            Sofotonic is Malik Tanveer's independent digital studio, created to help businesses build clear websites and useful digital products.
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
                className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-lg hover:bg-[#B8E3E9]/10 transition"
              >
                <Icon size={32} className="text-[#B8E3E9] mb-4" />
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
            Malik focuses on thoughtful development, useful design, and straightforward communication from the first conversation through delivery.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Story;
