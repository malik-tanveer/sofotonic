import { motion } from "framer-motion";
import { Mail, Github, Linkedin, Globe } from "lucide-react";

const teamMembers = [
  {
    name: "Full Stack Developer",
    role: "Full Stack Developer",
    desc: "Specialized in building scalable, secure, and high-performance web & mobile applications using modern technologies.",
    image:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e",
    email: "mailto:developer@sofotonic.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    website: "#",
  },
  {
    name: "Agentic AI Frontend Developer",
    role: "Agentic AI & Frontend Developer",
    desc: "Focused on AI-driven user interfaces, intelligent agents, and modern frontend experiences powered by automation.",
    image:
      "https://images.unsplash.com/photo-1544723795-3fb6469f5b39",
    email: "mailto:ai@sofotonic.com",
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    website: "#",
  },
];

const Team = () => {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-cyan-400/10 rounded-full blur-[180px]" />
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
            Meet The Team
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            A small but powerful team combining development expertise and AI
            innovation to deliver high-impact digital solutions.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="grid md:grid-cols-2 gap-10">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-lg hover:bg-cyan-400/10 transition"
            >
              {/* Image */}
              <img
                src={member.image}
                alt={member.name}
                className="w-full h-72 object-cover rounded-2xl mb-6"
              />

              {/* Info */}
              <h3 className="text-2xl font-semibold text-white mb-1">
                {member.name}
              </h3>
              <p className="text-cyan-400 text-sm mb-4">
                {member.role}
              </p>
              <p className="text-gray-300 text-sm leading-relaxed mb-6">
                {member.desc}
              </p>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={member.email}
                  className="p-3 rounded-full bg-white/10 hover:bg-cyan-400 hover:text-[#0B2E33] transition"
                >
                  <Mail size={18} />
                </a>
                <a
                  href={member.github}
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-cyan-400 hover:text-[#0B2E33] transition"
                >
                  <Github size={18} />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  className="p-3 rounded-full bg-white/10 hover:bg-cyan-400 hover:text-[#0B2E33] transition"
                >
                  <Linkedin size={18} />
                </a>
                <a
                  href={member.website}
                  className="p-3 rounded-full bg-white/10 hover:bg-cyan-400 hover:text-[#0B2E33] transition"
                >
                  <Globe size={18} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
