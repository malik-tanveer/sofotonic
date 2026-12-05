import { motion } from "framer-motion";
import { CheckCircle, XCircle, Sparkles } from "lucide-react";

const comparison = [
  {
    title: "Business-First Thinking",
    sofotonic: "We focus on your business goals, ROI, and long-term growth.",
    others: "Mostly focused on visuals or just completing tasks."
  },
  {
    title: "Modern & Future-Ready Tech",
    sofotonic: "We use modern stacks, AI-driven solutions, and best practices.",
    others: "Outdated tools and limited scalability."
  },
  {
    title: "Clear Communication",
    sofotonic: "Transparent updates, clear timelines, and honest advice.",
    others: "Irregular communication and unclear processes."
  },
  {
    title: "Quality Over Quantity",
    sofotonic: "We take limited projects to ensure top-quality delivery.",
    others: "Handling too many projects at once."
  },
];

const Different = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[950px] h-[950px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Why Sofotonic Is Different
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-lg">
            We don’t just deliver digital services — we become your strategic
            digital partner focused on real results.
          </p>
        </motion.div>

        {/* Comparison Table */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Sofotonic Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-[#B8E3E9]/10 border border-[#B8E3E9]/30 rounded-3xl p-6"
          >
            <h3 className="text-2xl font-bold text-[#B8E3E9] mb-6 flex items-center gap-2">
              <Sparkles size={22} /> Sofotonic
            </h3>

            <div className="space-y-6">
              {comparison.map((item, index) => (
                <div key={index}>
                  <div className="flex items-start gap-3 mb-2">
                    <CheckCircle className="text-[#B8E3E9] mt-1" size={20} />
                    <p className="text-white font-medium">{item.title}</p>
                  </div>
                  <p className="text-gray-300 text-sm ml-8">
                    {item.sofotonic}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* VS Divider */}
          <div className="hidden lg:flex items-center justify-center">
            <span className="text-gray-500 font-semibold">VS</span>
          </div>

          {/* Others Column */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-6"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Typical Agencies
            </h3>

            <div className="space-y-6">
              {comparison.map((item, index) => (
                <div key={index}>
                  <div className="flex items-start gap-3 mb-2">
                    <XCircle className="text-red-400 mt-1" size={20} />
                    <p className="text-white font-medium">{item.title}</p>
                  </div>
                  <p className="text-gray-400 text-sm ml-8">
                    {item.others}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Different;
