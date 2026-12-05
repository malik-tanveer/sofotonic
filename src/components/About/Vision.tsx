import { motion } from "framer-motion";
import { Globe, Rocket, Users, Lightbulb } from "lucide-react";

const visionPoints = [
  {
    icon: Globe,
    title: "Global Impact",
    desc: "To help businesses compete and succeed globally through powerful digital solutions.",
  },
  {
    icon: Rocket,
    title: "Future-Ready Technology",
    desc: "Building scalable and innovative products that evolve with technology and market trends.",
  },
  {
    icon: Users,
    title: "People-Centered Growth",
    desc: "Creating meaningful experiences for users while helping brands build lasting relationships.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Creativity",
    desc: "Pushing creative boundaries to deliver solutions that are both functional and inspiring.",
  },
];

const Vision = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/2 translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="Sofotonic Vision"
            className="rounded-3xl w-full object-cover shadow-2xl"
          />
          <div className="absolute inset-0 rounded-3xl bg-[#B8E3E9]/10 blur-2xl -z-10" />
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Vision
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            Our vision at{" "}
            <span className="text-[#B8E3E9] font-semibold">Sofotonic</span> is to
            become a trusted global digital partner for businesses seeking
            innovation, growth, and long-term success.
          </p>

          <p className="text-gray-400 leading-relaxed mb-10">
            We aim to shape the future of digital experiences by combining
            strategy, creativity, and technology — helping brands stand out,
            scale faster, and create meaningful impact.
          </p>

          {/* Vision Points */}
          <div className="grid sm:grid-cols-2 gap-6">
            {visionPoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex gap-4 items-start bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-md hover:bg-[#B8E3E9]/10 transition"
                >
                  <Icon size={26} className="text-[#B8E3E9] mt-1" />
                  <div>
                    <h4 className="text-white font-semibold mb-1">
                      {item.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Vision;
