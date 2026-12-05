import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Zap, Target, Rocket } from "lucide-react";

const GetStarted = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    project: "",
  });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await emailjs.send(
        "service_nota6pj",
        "template_3fmvcdi",
        {
          user_name: formData.name,
          user_email: formData.email,
          subject: `Project enquiry: ${formData.project || "Not specified"}`,
          message: `New project enquiry from the Get Started form. Project type: ${formData.project || "Not specified"}`,
        },
        "Lza57SofqlIjFlViT"
      );
      setStatus("success");
      setFormData({ name: "", email: "", project: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <>
      {/* Unique Hero - Exciting & Different */}
      <section className="relative py-24 md:py-32 lg:py-40 bg-[#0B2E33] overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] md:w-[1300px] md:h-[1300px] bg-gradient-to-br from-[#B8E3E9]/15 via-[#93B1B5]/10 to-[#0B2E33]/10 rounded-full blur-[220px]" />
        </div>

        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="inline-block mb-8 px-8 py-3 rounded-full bg-gradient-to-r from-[#B8E3E9]/20 to-[#4F7C82]/20 border border-[#B8E3E9]/30 backdrop-blur-md text-[#93B1B5] font-bold text-lg"
          >
            Ready to Launch Your Project?
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white mb-10 leading-tight"
          >
            Start Building Your
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B8E3E9] to-[#4F7C82] drop-shadow-[0_0_40px_rgba(184,227,233,0.8)]">
              Digital Success
            </span>
            {" "}Today
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-300 mb-16 max-w-4xl mx-auto"
          >
            Share a few details and Malik will follow up to discuss your project, goals, and next steps.
          </motion.p>
        </div>
      </section>

      {/* 3-Step Process */}
      <section className="py-20 bg-[#0B2E33]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#B8E3E9]/20 flex items-center justify-center">
                <Zap size={36} className="text-[#B8E3E9]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">1. Tell Us Your Idea</h3>
              <p className="text-gray-400">Share your vision in the quick form below</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#B8E3E9]/20 flex items-center justify-center">
                <Target size={36} className="text-[#B8E3E9]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">2. Get Custom Plan</h3>
              <p className="text-gray-400">We review and send tailored proposal</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-[#B8E3E9]/20 flex items-center justify-center">
                <Rocket size={36} className="text-[#B8E3E9]" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">3. Launch & Grow</h3>
              <p className="text-gray-400">We build and deliver your project</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Form */}
      <section className="py-24 bg-[#0B2E33]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white/5 backdrop-blur-lg rounded-3xl border border-white/10 p-10 md:p-16 shadow-[0_0_80px_rgba(184,227,233,0.2)]">
            <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
              Start Your Project in 60 Seconds
            </h2>

            <form onSubmit={handleSubmit} className="space-y-8">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name *"
                required
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:border-[#B8E3E9] focus:shadow-[0_0_30px_rgba(184,227,233,0.4)] transition-all duration-500"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email *"
                required
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:border-[#B8E3E9] focus:shadow-[0_0_30px_rgba(184,227,233,0.4)] transition-all duration-500"
              />

              <select
                name="project"
                value={formData.project}
                onChange={handleChange}
                required
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:border-[#B8E3E9] focus:shadow-[0_0_30px_rgba(184,227,233,0.4)] transition-all duration-500"
              >
                <option value="" disabled>
                  What do you need? *
                </option>
                <option style={{color: "black"}} value="website">Website Development</option>
                <option style={{color: "black"}} value="mobile">Mobile App</option>
                <option style={{color: "black"}} value="design">UI/UX Design</option>
                <option style={{color: "black"}} value="branding">Branding</option>
                <option style={{color: "black"}} value="marketing">Digital Marketing</option>
                <option style={{color: "black"}} value="ecommerce">E-commerce Store</option>
                <option style={{color: "black"}} value="cms">WordPress/Shopify</option>
                <option style={{color: "black"}} value="other">Something Else</option>
              </select>

              <div className="text-center">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-16 py-6 rounded-full bg-gradient-to-r from-[#B8E3E9] to-[#4F7C82] text-[#0B2E33] font-extrabold text-2xl hover:shadow-[0_0_100px_rgba(184,227,233,1)] hover:scale-105 transition-all duration-700 disabled:opacity-70"
                >
                  {status === "sending" ? "Sending..." : "Get My Free Quote →"}
                </button>
              </div>

              {status === "success" && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-green-400 text-center text-2xl font-bold"
                >
                  Thanks! Your enquiry has been sent to Malik.
                </motion.p>
              )}
              {status === "error" && <p role="alert" className="text-red-300 text-center">Message could not be sent. Please email <a className="underline" href="mailto:mtanveerdev.33@gmail.com">mtanveerdev.33@gmail.com</a> or contact Malik on WhatsApp.</p>}
            </form>

            <p className="text-center text-gray-400 mt-10">
              No spam • No obligation • Quick response guaranteed
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default GetStarted;
