import { motion, AnimatePresence } from "framer-motion";
import { Star,
  //  ChevronLeft, ChevronRight,
    Quote } from "lucide-react";
import { useState, useEffect } from "react";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "CEO, TechMart",
    review:
      "Outstanding work! They delivered our e-commerce website ahead of schedule with amazing design and performance.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    name: "Sara Ali",
    role: "Founder, BeautyHub",
    review:
      "Best decision we made. Our mobile app and branding turned out better than we imagined.",
    rating: 5,
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Usman Malik",
    role: "Marketing Head, GrowFast",
    review:
      "Professional team. Communication improved over time and final results were solid.",
    rating: 4,
    image: "https://randomuser.me/api/portraits/men/56.jpg",
  },
];
const StarRating = ({ rating }: { rating: number }) => {

  return (
    <div className="flex justify-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={26}
          className={`${
            i < rating
              ? "fill-current text-yellow-400"
              : "text-white/20"
          }`}
        />
      ))}
    </div>
  );
};

const Testimonials = () => {
  const [index, setIndex] = useState(0);

  // ✅ Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  // const prev = () =>
  //   setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  // const next = () =>
  //   setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));

  return (
    <section className="relative bg-[#0B2E33] py-28 text-white overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600"
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-[#0B2E33]/75" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Client <span className="text-cyan-400">Feedback</span>
          </h2>
          <p className="text-gray-300 text-xl">
            Honest words from clients who trust our work.
          </p>
        </div>

        {/* Slider */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-lg p-14 md:p-20"
            >
              <Quote className="absolute top-10 left-10 w-14 h-14 text-cyan-400/10" />

              <StarRating rating={testimonials[index].rating} />

              <p className="text-2xl md:text-3xl text-center text-gray-200 leading-relaxed my-12">
                “{testimonials[index].review}”
              </p>

              <div className="flex flex-col items-center">
                <img
                  src={testimonials[index].image}
                  alt={testimonials[index].name}
                  className="w-18 h-18 rounded-full mb-4 border border-cyan-400/40"
                />
                <h4 className="text-2xl font-semibold text-cyan-300">
                  {testimonials[index].name}
                </h4>
                <p className="text-gray-400">
                  {testimonials[index].role}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Arrows */}
          {/* <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16
                       p-3 rounded-full bg-white/5 border border-white/10
                       hover:bg-white/10 transition"
          >
            <ChevronLeft className="text-cyan-400 w-7 h-7" />
          </button>

          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-16
                       p-3 rounded-full bg-white/5 border border-white/10
                       hover:bg-white/10 transition"
          >
            <ChevronRight className="text-cyan-400 w-7 h-7" />
          </button> */}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-3 rounded-full transition-all duration-300 ${
                i === index
                  ? "w-10 bg-cyan-400"
                  : "w-3 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
