import { motion } from "framer-motion";
import { Code, Palette, Megaphone, TrendingUp, Users, Shield } from "lucide-react";

const points = [
  {
    icon: Code,
    title: "Beyond Just Coding",
    desc: "We don’t just write code. We build scalable, secure, and performance-driven digital products tailored to your business goals.",
  },
  {
    icon: Palette,
    title: "Design That Converts",
    desc: "From UI/UX to full branding systems, our designs are crafted to build trust, improve usability, and drive conversions.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Growth",
    desc: "We help your brand grow with SEO, digital marketing, and social media strategies that bring real, measurable results.",
  },
  {
    icon: TrendingUp,
    title: "Business-Oriented Approach",
    desc: "Every decision we make is aligned with your business objectives, ROI, and long-term growth — not just visuals.",
  },
  {
    icon: Users,
    title: "Dedicated Partnership",
    desc: "We work as your extended team, offering transparency, communication, and long-term support at every stage.",
  },
  {
    icon: Shield,
    title: "Reliable & Secure",
    desc: "Security, performance, and reliability are built into everything we deliver — from websites to enterprise solutions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative py-28 bg-[#0B2E33] overflow-hidden">
      {/* Background Image + Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-cyan-400/15 blur-[200px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-4xl mx-auto mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Why Choose <span className="text-cyan-400">Sofotonic</span>
          </h2>
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed">
            We are your full-service digital partner — combining expert development, creative design, and growth-driven marketing to deliver real business results.
          </p>
        </motion.div>

        {/* Points Grid - Now 3 columns on large screens */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {points.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.03 }}
                className="group relative rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-md
                           hover:border-cyan-400/50 transition-all duration-500
                           hover:shadow-[0_0_60px_rgba(56,189,248,0.4)]"
              >
                {/* Hover Glow Background */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Icon */}
                <div className="mb-6 w-16 h-16 rounded-2xl bg-cyan-400/10 flex items-center justify-center
                                group-hover:bg-cyan-400 group-hover:scale-110 transition-all duration-500">
                  <Icon size={32} className="text-cyan-400 group-hover:text-[#0B2E33] transition" />
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-300 leading-relaxed">
                  {item.desc}
                </p>

                {/* Bottom Glow Line */}
                <div className="absolute inset-x-8 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;