import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Globe, Phone, MessageCircle } from "lucide-react";

const profile = {
  name: "Malik Tanveer",
  role: "Independent Full-Stack Developer",
  desc: "I design and build responsive websites and practical digital products, from the first idea through launch. Sofotonic is my independent studio; I personally handle every project and client conversation.",
  email: "mailto:mtanveerdev.33@gmail.com",
  github: "https://github.com/malaik-tanveer",
  linkedin: "https://www.linkedin.com/in/malik-tanveer-8bbaa13b2/",
  website: "https://tanveer-49ddc.web.app/",
  phone: "tel:+923257048768",
  whatsapp: "https://wa.me/923257048768",
};

const Team = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-[#B8E3E9]/10 rounded-full blur-[180px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Meet the Developer
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Sofotonic is run by Malik Tanveer, an independent developer who works directly with every client.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-1 gap-10 max-w-3xl mx-auto">
          {[profile].map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg hover:bg-[#B8E3E9]/10 transition"
            >
              {/* Image */}
              <div className="mb-6 rounded-2xl border border-white/10 bg-[#4F7C82]/20 p-8 md:p-10">
                <p className="text-[#B8E3E9] text-sm uppercase tracking-[0.25em] mb-3">Independent developer · Sofotonic</p>
                <p className="text-white text-3xl md:text-4xl font-bold">Building useful digital experiences.</p>
              </div>

              {/* Info */}
              <h3 className="text-2xl font-semibold text-white mb-1">
                {member.name}
              </h3>
              <p className="text-[#B8E3E9] text-sm mb-4">
                {member.role}
              </p>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {member.desc}
              </p>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={member.email} aria-label="Email Malik Tanveer"
                  className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"
                >
                  <Mail size={18} />
                </a>
                <a
                  href={member.github} aria-label="GitHub profile" rel="noreferrer"
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"
                >
                  <Github size={18} />
                </a>
                <a
                  href={member.linkedin} aria-label="LinkedIn profile" rel="noreferrer"
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={member.website} aria-label="Portfolio" target="_blank" rel="noreferrer"
                  className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"
                >
                  <Globe size={18} />
                </a>
                <a href={member.whatsapp} aria-label="WhatsApp Malik Tanveer" target="_blank" rel="noreferrer" className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"><MessageCircle size={18} /></a>
                <a href={member.phone} aria-label="Call Malik Tanveer" className="p-3 rounded-full bg-white/10 hover:bg-[#B8E3E9] hover:text-[#0B2E33] transition"><Phone size={18} /></a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
