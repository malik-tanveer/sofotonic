import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const services = [
  {
    title: "Web Development",
    desc: "Fast, secure, and SEO-friendly websites built with modern technologies.",
    points: [
      { title: "Responsive layouts", detail: "Websites that adapt perfectly to all screen sizes and devices." },
      { title: "High performance", detail: "Optimized code and assets for fast loading speed." },
      { title: "SEO optimized", detail: "Built with search engine best practices for better ranking." },
      { title: "React / Next.js", detail: "Modern frameworks for scalable and powerful applications." }
    ],
  },
  {
    title: "Mobile App Development",
    desc: "Scalable mobile apps for iOS & Android with smooth user experience.",
    points: [
      { title: "Cross-platform apps", detail: "Single codebase for both iOS and Android for faster delivery." },
      { title: "Secure backend", detail: "Encrypted and reliable backend to protect your data." },
      { title: "Smooth UX/UI", detail: "Intuitive interfaces that enhance user satisfaction." },
      { title: "App store ready", detail: "Compliant with App Store and Google Play guidelines for fast approval." }
    ],
  },
  {
    title: "Graphic Design & UI/UX",
    desc: "Clean branding and user-centered interface design.",
    points: [
      { title: "Brand identity", detail: "Logo, colors, and visual style that reflects your brand." },
      { title: "UI/UX design", detail: "User interfaces designed for easy navigation and engagement." },
      { title: "Wireframes", detail: "Blueprints of your app or website for clear planning." },
      { title: "Prototypes", detail: "Interactive mockups to visualize and test user experience." }
    ],
  },
  {
    title: "Social Media Management",
    desc: "Strategic content and consistent posting to grow your audience.",
    points: [
      { title: "Content creation", detail: "High-quality posts, graphics, and videos to attract followers." },
      { title: "Posting strategy", detail: "Optimized schedules to maximize engagement." },
      { title: "Audience growth", detail: "Targeted campaigns to increase followers and reach." },
      { title: "Performance tracking", detail: "Analyze metrics to improve content strategy continuously." }
    ],
  },
  {
    title: "Digital Marketing & SEO",
    desc: "Data-driven marketing to increase traffic and conversions.",
    points: [
      { title: "SEO optimization", detail: "On-page and off-page SEO to boost organic traffic." },
      { title: "Paid ads", detail: "Effective ad campaigns on Google, Facebook, and Instagram." },
      { title: "Analytics", detail: "Track user behavior and marketing performance with precision." },
      { title: "Conversion tracking", detail: "Identify and optimize actions that lead to sales." }
    ],
  },
  {
    title: "E-commerce Solutions",
    desc: "High-converting online stores built for scalability.",
    points: [
      { title: "Secure payments", detail: "Safe and reliable payment gateways for customer trust." },
      { title: "Product management", detail: "Easy tools to manage inventory and product listings." },
      { title: "Sales optimization", detail: "Techniques to boost conversion rates and average order value." },
      { title: "Shopify / Custom", detail: "Flexible e-commerce platforms tailored to your business needs." }
    ],
  },
  {
    title: "WordPress & Shopify",
    desc: "Easy-to-manage CMS solutions for growing businesses.",
    points: [
      { title: "Custom themes", detail: "Tailored designs that match your brand identity." },
      { title: "Fast loading", detail: "Optimized websites for quick user access and lower bounce rates." },
      { title: "SEO ready", detail: "Built-in tools and structure to improve search engine ranking." },
      { title: "Easy management", detail: "User-friendly backend to manage content and products effortlessly." }
    ],
  },
];

const ServiceSection = () => {
  // Fix: define type for activePoints
  // key = service index (number), value = point index (number | null)
  const [activePoints, setActivePoints] = useState<{ [key: number]: number | null }>({});

  const togglePoint = (serviceIndex: number, pointIndex: number) => {
    setActivePoints((prev) => ({
      ...prev,
      [serviceIndex]: prev[serviceIndex] === pointIndex ? null : pointIndex,
    }));
  };

  return (
    <section className="py-24 bg-[#0B2E33] text-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl font-bold mb-4">Our Services</h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Focused digital services built for performance, clarity, and growth.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-items-center align-items-center">
          {services.map((service, serviceIdx) => (
            <motion.div
              key={serviceIdx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: serviceIdx * 0.05 }}
              className="w-full max-w-sm bg-[#0F3A40]/60 backdrop-blur-xl rounded-2xl px-7 py-8 border border-white/5"
            >
              <h3 className="text-lg font-semibold text-[#B8E3E9] mb-3">
                {service.title}
              </h3>

              <p className="text-gray-300 text-sm mb-6">
                {service.desc}
              </p>

              <ul className="space-y-3 w-full">
                {service.points.map((point, pointIdx) => (
                  <li key={pointIdx}>
                    <button
                      onClick={() => togglePoint(serviceIdx, pointIdx)}
                      className="flex items-center gap-2 text-sm text-gray-300 hover:text-[#B8E3E9] transition w-full justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[#B8E3E9]">▹</span>
                        {point.title}
                      </div>
                      <span className="text-[#B8E3E9]">
                        {activePoints[serviceIdx] === pointIdx ? "−" : "+"}
                      </span>
                    </button>

                    <AnimatePresence>
                      {activePoints[serviceIdx] === pointIdx && (
                        <motion.p
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="ml-5 mt-2 text-xs text-gray-400 leading-relaxed"
                        >
                          {point.detail}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;