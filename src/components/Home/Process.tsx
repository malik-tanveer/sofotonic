import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Understanding Your Vision",
    desc: "We begin by deeply understanding your business goals, audience, and long-term vision to ensure complete alignment.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200",
  },
  {
    step: "02",
    title: "Strategy & Planning",
    desc: "A structured digital roadmap designed for scalability, performance, and measurable growth.",
    image:
      "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200",
  },
  {
    step: "03",
    title: "Design & Experience",
    desc: "Clean, modern UI/UX focused on clarity, trust, and high conversion experiences.",
    image:
      "https://images.unsplash.com/photo-1545235617-9465d2a55698?q=80&w=1200",
  },
  {
    step: "04",
    title: "Development & Integration",
    desc: "Fast, secure, and scalable development using modern technologies and best practices.",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
  },
  {
    step: "05",
    title: "Marketing & Growth",
    desc: "Data-driven marketing, SEO, and optimization strategies to accelerate business growth.",
    image:
      "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200",
  },
  {
    step: "06",
    title: "Launch & Optimization",
    desc: "We launch, monitor, optimize, and scale your digital presence for long-term success.",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1200",
  },
];

const Process = () => {
  return (
    <section className="home-process relative py-32 bg-[#0B2E33] overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=1600"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="home-image-overlay absolute inset-0 bg-[#0B2E33]/70" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-28"
        >
          <span className="text-[#B8E3E9] uppercase tracking-widest text-sm font-semibold">
            Our Process
          </span>
          <h2 className="mt-6 text-5xl md:text-6xl font-bold text-white">
            From Idea to <span className="text-[#B8E3E9]">Digital Success</span>
          </h2>
          <p className="mt-6 text-gray-300 text-xl leading-relaxed">
            A refined and proven approach that blends strategy, creativity, and technology.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="space-y-32">
          {steps.map((item, index) => {
            const reverse = index % 2 !== 0;

            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={`grid grid-cols-1 md:grid-cols-2 gap-16 items-center ${
                  reverse ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <div className={`${reverse ? "md:order-2" : ""}`}>
                  <div className="relative rounded-3xl overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-[420px] object-cover"
                    />
                    <div className="absolute inset-0 bg-[#B8E3E9]/10" />
                  </div>
                </div>

                {/* Content */}
                <div className={`${reverse ? "md:order-1" : ""}`}>
                  <div className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-12 hover:border-[#B8E3E9]/60 transition">
                    
                    <h3 className="text-[#B8E3E9] text-6xl font-bold block mb-6">
                      {item.title}
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Process;
