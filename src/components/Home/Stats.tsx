import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

// Updated stats
const stats = [
  { value: 12, label: "Projects Completed", suffix: "+" },
  { value: 8, label: "Happy Clients", suffix: "+" },
  { value: 0.5, label: "Years Experience", suffix: "+" },
  { value: 2, label: "Expert Team Members", suffix: "" },
];

const CountUp = ({ value, suffix = "" }: { value: number; suffix?: string }) => {
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate: (v) => {
          setDisplay(value < 1 ? Math.round(v * 10) / 10 : Math.round(v));
        },
      });
      return () => controls.stop();
    }
  }, [inView, count, value]);

  return (
    <span ref={ref}>
      {display} {suffix}
    </span>
  );
};

const Stats = () => {
  return (
    <section className="relative py-20 bg-[#0B2E33] overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Our Impact in <span className="text-cyan-400">Numbers</span>
          </h2>
          <p className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Proven results in our first 6 months of delivering digital solutions.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.15 }}
              className="text-center rounded-xl bg-white/5 p-8 backdrop-blur-md"
            >
              {/* Number */}
              <h3 className="text-4xl md:text-5xl font-bold text-cyan-300 mb-2">
                <CountUp value={stat.value} suffix={stat.suffix} />
              </h3>

              {/* Label */}
              <p className="text-gray-300 text-lg">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
