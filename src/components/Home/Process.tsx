import { motion } from "framer-motion";


const steps = [
  {
    step: "01",
    title: "Understanding Your Vision",
    desc: "We start by deeply understanding your business goals, target audience, market position, and long-term vision. This ensures every decision aligns with your brand direction.",
  },
  {
    step: "02",
    title: "Strategy & Planning",
    desc: "Our team creates a complete digital roadmap covering development, design, branding, and marketing. We focus on scalability, performance, and measurable growth.",
  },
  {
    step: "03",
    title: "Design & Experience",
    desc: "We design clean, modern, and conversion-focused user experiences. UI/UX, branding, and visual identity are crafted to build trust and engagement.",
  },
  {
    step: "04",
    title: "Development & Integration",
    desc: "From websites and apps to e-commerce and CMS solutions, we build fast, secure, and scalable products using modern technologies.",
  },
  {
    step: "05",
    title: "Marketing & Growth",
    desc: "Beyond development, we help you grow through SEO, digital marketing, social media management, and performance optimization.",
  },
  {
    step: "06",
    title: "Launch & Optimization",
    desc: "After launch, we monitor performance, optimize continuously, and scale your digital presence to ensure long-term success.",
  },
];


const Process = () => {
  return (
    <section className="relative py-32 bg-[#0B2E33] overflow-hidden">
      {/* Background Image + Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://img.freepik.com/premium-photo/digital-data-technology-wave-particle-sound-wave-concept-big-data-data-science-wave-background_518816-1822.jpg"
          alt="Abstract teal glow wave background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-cyan-400/20 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center max-w-5xl mx-auto mb-28"
        >
          <span className="text-cyan-400 uppercase tracking-widest text-sm font-semibold">
            Our Proven Process
          </span>
          <h2 className="mt-6 text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            From Idea to <span className="text-cyan-400">Digital Success</span>
          </h2>
          <p className="mt-8 text-gray-300 text-xl md:text-2xl leading-relaxed">
            A structured, transparent approach that combines strategy, creativity, and technology to deliver outstanding results.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-6xl mx-auto">
          {/* Central Connecting Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-400/40 to-transparent hidden md:block" />

          <div className="space-y-24 md:space-y-32">
            {steps.map((item, index) => {
              const isLeft = index % 2 === 0;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: index * 0.15 }}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
                >
                  {/* Left Side Card (for odd indexes) */}
                  {isLeft && (
                    <div className="md:pr-20">
                      <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-lg
                                      hover:border-cyan-400/60 transition-all duration-700
                                      hover:shadow-[0_0_90px_rgba(56,189,248,0.5)]">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="flex items-center gap-6 mb-8">
                          <span className="text-6xl font-bold text-cyan-400 drop-shadow-[0_0_30px_rgba(56,189,248,0.8)]">
                            {item.step}
                          </span>
                          <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-300 transition">
                            {item.title}
                          </h3>
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed">
                          {item.desc}
                        </p>

                        <div className="absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                      </div>
                    </div>
                  )}

                  {/* Spacer for Right Side */}
                  {!isLeft && <div className="hidden md:block" />}

                  {/* Timeline Dot (Center) */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-cyan-400 shadow-[0_0_40px_rgba(56,189,248,1)] hidden md:block" />

                  {/* Right Side Card (for even indexes) */}
                  {!isLeft && (
                    <div className="md:pl-20">
                      <div className="group relative rounded-3xl border border-white/10 bg-white/5 p-12 backdrop-blur-lg
                                      hover:border-cyan-400/60 transition-all duration-700
                                      hover:shadow-[0_0_90px_rgba(56,189,248,0.5)]">
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-bl from-cyan-400/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="flex items-center gap-6 mb-8">
                          <span className="text-6xl font-bold text-cyan-400 drop-shadow-[0_0_30px_rgba(56,189,248,0.8)]">
                            {item.step}
                          </span>
                          <h3 className="text-3xl md:text-4xl font-bold text-white group-hover:text-cyan-300 transition">
                            {item.title}
                          </h3>
                        </div>

                        <p className="text-gray-300 text-lg leading-relaxed">
                          {item.desc}
                        </p>

                        <div className="absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
                      </div>
                    </div>
                  )}

                  {/* Left Spacer for Even */}
                  {isLeft && <div className="hidden md:block" />}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;