import { motion } from "framer-motion";
import { Code2, Palette, TrendingUp, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Code2,
    title: "Modern Development",
    desc: "We build fast, scalable, and secure web & mobile applications using modern technologies tailored to your business goals.",
  },
  {
    icon: Palette,
    title: "Design With Purpose",
    desc: "Our UI/UX and branding solutions are designed to convert users, build trust, and create memorable digital experiences.",
  },
  {
    icon: TrendingUp,
    title: "Growth Focused",
    desc: "Beyond design & development, we help businesses grow through SEO, digital marketing, and data-driven strategies.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable Partnership",
    desc: "We believe in long-term partnerships, transparency, and delivering solutions that create real business impact.",
  },
];

const Mission = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Mission
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-6">
            At <span className="text-[#B8E3E9] font-semibold">Sofotonic</span>,
            our mission is to help businesses succeed in the digital world by
            delivering powerful, scalable, and result-driven digital solutions.
          </p>

          <p className="text-gray-400 leading-relaxed">
            We combine modern development, creative design, and strategic
            marketing to build digital products that don’t just look good —
            they perform, convert, and grow your business online.
          </p>

          {/* Features */}
          <div className="mt-10 grid sm:grid-cols-2 gap-6">
            {features.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5 backdrop-blur-md hover:bg-[#B8E3E9]/10 transition"
                >
                  <Icon className="text-[#B8E3E9] mb-3" size={28} />
                  <h4 className="text-white font-semibold mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
            alt="Sofotonic Mission"
            className="rounded-3xl w-full object-cover shadow-2xl"
          />

          {/* Image Glow */}
          <div className="absolute inset-0 rounded-3xl bg-[#B8E3E9]/10 blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default Mission;
