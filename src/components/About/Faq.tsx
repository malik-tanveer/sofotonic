import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What services does Sofotonic provide?",
    a: "Malik offers website development, mobile apps, UI/UX and branding, e-commerce, WordPress and Shopify, social media support, and digital marketing services."
  },
  {
    q: "How long has Sofotonic been operating?",
    a: "Sofotonic is Malik Tanveer's independent digital studio. Malik works directly with clients from the first discussion through delivery."
  },
  {
    q: "Do you work with startups or small businesses?",
    a: "Yes, we love working with startups and growing businesses. We help turn ideas into scalable digital products and strong online brands."
  },
  {
    q: "Can you handle full projects from start to finish?",
    a: "Absolutely. From strategy and design to development, deployment, and growth — we handle end-to-end digital projects."
  },
  {
    q: "How can I contact Malik?",
    a: "Email mtanveerdev.33@gmail.com, call or WhatsApp +92 325 7048768, or use the contact form on this website."
  },
];

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-gray-300 text-lg">
            Answers to common questions about working with Sofotonic.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-5">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-2xl backdrop-blur-lg"
              >
                {/* Question */}
                <button
                  onClick={() =>
                    setActiveIndex(isOpen ? null : index)
                  }
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-white font-medium">
                    {item.q}
                  </span>
                  {isOpen ? (
                    <Minus className="text-[#B8E3E9]" />
                  ) : (
                    <Plus className="text-[#B8E3E9]" />
                  )}
                </button>

                {/* Answer */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden px-6 pb-6"
                    >
                      <p className="text-gray-300 text-sm leading-relaxed">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
