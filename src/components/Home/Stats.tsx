import { motion } from "framer-motion";

const facts = [
  { value: "01", label: "Independent developer" },
  { value: "07", label: "Service areas" },
  { value: "1:1", label: "Direct client communication" },
  { value: "01", label: "Point of contact, start to launch" },
];

export default function Stats() {
  return (
    <section className="home-stats py-16 bg-[#0B2E33]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map((fact, index) => (
            <motion.div key={fact.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }} className="rounded-2xl border border-[#93B1B5]/20 bg-[#4F7C82]/10 p-6 text-center">
              <p className="text-3xl md:text-4xl font-bold text-[#B8E3E9]">{fact.value}</p>
              <p className="mt-2 text-sm text-[#93B1B5]">{fact.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
