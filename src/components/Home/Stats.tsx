import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

const stats = [
  { value: 250, label: "Projects Completed", suffix: "+" },
  { value: 120, label: "Happy Clients", suffix: "+" },
  { value: 5, label: "Years Experience", suffix: "+" },
  { value: 15, label: "Expert Team Members", suffix: "+" },
];

const CountUp = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      animate(count, value, { duration: 2.5, ease: "easeOut" });
    }
  }, [inView, count, value]);

  return <motion.span ref={ref}><motion.span>{rounded}</motion.span>{suffix}</motion.span>;
};

const Stats = () => {
  return (
    <section className="relative py-24 bg-[#0B2E33] overflow-hidden">
      {/* Background Image + Overlay + Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-wave-formed-glowing-particles-dark-background-mesmerizing-featuring-created-numerous-image-evokes-sense-377639698.jpg"
          alt="Abstract glow background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-cyan-400/15 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Our Impact in <span className="text-cyan-400">Numbers</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Proven results from years of delivering exceptional digital solutions to businesses worldwide.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              whileHover={{ y: -12, scale: 1.05 }}
              className="group relative rounded-2xl border border-white/10 bg-white/5 p-10 text-center backdrop-blur-md
                         hover:border-cyan-400/60 transition-all duration-500
                         hover:shadow-[0_0_60px_rgba(56,189,248,0.4)] cursor-default"
            >
              {/* Inner Glow on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Number with Count Up */}
              <h3 className="text-5xl md:text-6xl font-extrabold text-cyan-300 mb-4">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </h3>

              <p className="text-gray-300 text-lg tracking-wide">
                {stat.label}
              </p>

              {/* Bottom Glow Line */}
              <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;