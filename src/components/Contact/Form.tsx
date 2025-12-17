import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Form = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setError("");

    if (!formRef.current) return;

    emailjs
      .sendForm(
        "service_nota6pj",     // 🔴 change
        "template_3fmvcdi",    // 🔴 change
        formRef.current,
        "Lza57SofqlIjFlViT"      // 🔴 change
      )
      .then(
        () => {
          setSuccess("Message sent successfully!");
          setLoading(false);
          formRef.current?.reset();
        },
        () => {
          setError("Something went wrong. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <section className="relative py-28 bg-[#0B2E33] overflow-hidden">
      {/* Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-cyan-400/15 blur-[200px]" />
      </div>

      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4">
            Get in <span className="text-cyan-400">Touch</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or need expert digital solutions?
            Fill out the form below and our team will contact you shortly.
          </p>
        </motion.div>

        {/* Form */}
        <motion.form
          ref={formRef}
          onSubmit={sendEmail}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 
            bg-white/5 backdrop-blur-xl border border-white/10 
            rounded-2xl p-8 md:p-10 shadow-[0_0_60px_rgba(56,189,248,0.15)]"
        >
          {/* Name */}
          <input
            type="text"
            name="user_name"
            required
            placeholder="Your Name"
            className="w-full px-5 py-4 rounded-lg bg-[#081f24] 
              border border-white/10 text-white placeholder-gray-400 
              focus:outline-none focus:border-cyan-400"
          />

          {/* Email */}
          <input
            type="email"
            name="user_email"
            required
            placeholder="Your Email"
            className="w-full px-5 py-4 rounded-lg bg-[#081f24] 
              border border-white/10 text-white placeholder-gray-400 
              focus:outline-none focus:border-cyan-400"
          />

          {/* Subject */}
          <input
            type="text"
            name="subject"
            placeholder="Subject"
            className="md:col-span-2 w-full px-5 py-4 rounded-lg bg-[#081f24] 
              border border-white/10 text-white placeholder-gray-400 
              focus:outline-none focus:border-cyan-400"
          />

          {/* Message */}
          <textarea
            name="message"
            rows={6}
            required
            placeholder="Your Message"
            className="md:col-span-2 w-full px-5 py-4 rounded-lg bg-[#081f24] 
              border border-white/10 text-white placeholder-gray-400 
              focus:outline-none focus:border-cyan-400 resize-none"
          />

          {/* Button */}
          <div className="md:col-span-2 text-center">
            <button
              type="submit"
              disabled={loading}
              className="relative px-12 py-4 rounded-full 
                bg-gradient-to-r from-cyan-400 to-blue-500 
                text-[#0B2E33] font-bold text-lg
                shadow-[0_0_70px_rgba(56,189,248,0.9)]
                hover:shadow-[0_0_110px_rgba(56,189,248,1)]
                hover:scale-105 transition-all duration-500"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>

          {/* Messages */}
          {success && (
            <p className="md:col-span-2 text-green-400 text-center mt-4">
              {success}
            </p>
          )}
          {error && (
            <p className="md:col-span-2 text-red-400 text-center mt-4">
              {error}
            </p>
          )}
        </motion.form>
      </div>
    </section>
  );
};

export default Form;
