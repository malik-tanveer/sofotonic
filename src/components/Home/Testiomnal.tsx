import { motion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useState } from "react";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "CEO, TechMart",
    review:
      "Outstanding work! They delivered our e-commerce website ahead of schedule with amazing design and performance. Highly recommended!",
    rating: 5,
  },
  {
    name: "Sara Ali",
    role: "Founder, BeautyHub",
    review:
      "Best decision we made. Our mobile app and branding turned out better than we imagined. Professional team from start to finish.",
    rating: 5,
  },
  {
    name: "Usman Malik",
    role: "Marketing Head, GrowFast",
    review:
      "Good service overall, but there were a few delays in communication. The final website is solid though.",
    rating: 3,
  },
  {
    name: "Ayesha Siddiqui",
    role: "Owner, Foodies PK",
    review:
      "Incredible team! They transformed our online presence with Shopify store + SEO. Sales doubled in 3 months!",
    rating: 5,
  },
  {
    name: "Bilal Ahmed",
    role: "Director, EduLearn",
    review:
      "Professional, creative, and reliable. Our custom web app is flawless. Will work with them again!",
    rating: 4.5,
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const StarRating = ({ rating }: { rating: number }) => {
    const isLowRating = rating <= 3;
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;

    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => {
          if (i < fullStars) {
            return (
              <Star
                key={i}
                size={32}
                className={`fill-current drop-shadow-[0_0_10px_rgba(56,189,248,0.6)] ${
                  isLowRating ? "text-orange-400" : "text-cyan-400"
                }`}
              />
            );
          }
          if (i === fullStars && hasHalf) {
            return (
              <div key={i} className="relative">
                <Star size={32} className="text-white/20" />
                <div className="absolute inset-0 overflow-hidden w-1/2">
                  <Star size={32} className="fill-current text-cyan-400 drop-shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
                </div>
              </div>
            );
          }
          return <Star key={i} size={32} className="text-white/20" />;
        })}
      </div>
    );
  };

  return (
    <section className="relative bg-[#0B2E33] text-white py-32 overflow-hidden">
      {/* Premium Background Image + Glow */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://thumbs.dreamstime.com/b/abstract-teal-data-wave-digital-tech-technology-background-future-innovation-ai-big-cyber-security-sci-fi-concept-stunning-388960446.jpg"
          alt="Abstract teal glow background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/60" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-cyan-400/15 blur-[220px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-5xl mx-auto mb-24">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8"
          >
            Client <span className="text-cyan-400">Testimonials</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-gray-300 text-xl md:text-2xl leading-relaxed"
          >
            Real stories from real clients. See how we've helped businesses like yours grow and succeed.
          </motion.p>
        </div>

        {/* Testimonial Card */}
        <div className="relative max-w-6xl mx-auto">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="group relative rounded-3xl border border-white/10 bg-white/5 p-12 md:p-20 backdrop-blur-lg
                       shadow-[0_0_60px_rgba(56,189,248,0.2)]
                       hover:shadow-[0_0_90px_rgba(56,189,248,0.5)] transition-all duration-700"
          >
            {/* Inner Glow on Hover */}
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            {/* Quote Icons */}
            <Quote size={80} className="absolute top-10 left-10 text-cyan-400/10" />
            <Quote size={80} className="absolute bottom-10 right-10 text-cyan-400/10 rotate-180" />

            {/* Rating */}
            <div className="flex justify-center mb-10">
              <StarRating rating={testimonials[currentIndex].rating} />
            </div>

            {/* Review Text */}
            <p className="text-2xl md:text-3xl text-center text-gray-200 leading-relaxed mb-16 max-w-5xl mx-auto">
              "{testimonials[currentIndex].review}"
            </p>

            {/* Client Info */}
            <div className="text-center">
              <h4 className="text-3xl font-bold text-cyan-300">
                {testimonials[currentIndex].name}
              </h4>
              <p className="text-gray-400 text-xl mt-3">
                {testimonials[currentIndex].role}
              </p>
            </div>

            {/* Bottom Glow Line */}
            <div className="absolute inset-x-12 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
          </motion.div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-20 bg-white/5 backdrop-blur-lg p-5 rounded-full 
                       border border-white/10 hover:border-cyan-400/60 hover:bg-cyan-400/10 transition-all duration-500 group"
          >
            <ChevronLeft size={40} className="text-cyan-400 group-hover:-translate-x-2 transition" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-20 bg-white/5 backdrop-blur-lg p-5 rounded-full 
                       border border-white/10 hover:border-cyan-400/60 hover:bg-cyan-400/10 transition-all duration-500 group"
          >
            <ChevronRight size={40} className="text-cyan-400 group-hover:translate-x-2 transition" />
          </button>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-4 mt-16">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-4 h-4 rounded-full transition-all duration-500 ${
                  index === currentIndex
                    ? "bg-cyan-400 w-12 shadow-[0_0_20px_rgba(56,189,248,0.8)]"
                    : "bg-white/20 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;