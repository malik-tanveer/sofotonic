import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";

const work = [
  {
    type: "Business management SaaS",
    title: "SmartBiz OS",
    description: "Manage stock, customers, receipts, and sales analytics in a responsive workspace.",
    href: "https://smartbiz-os-92c8b.web.app/",
    action: "Explore SmartBiz OS",
  },
  {
    type: "Personal portfolio",
    title: "Malik Tanveer | Developer Portfolio",
    description: "Explore Malik's development work and contact him directly about a project.",
    href: "https://tanveer-49ddc.web.app/",
    action: "Visit portfolio",
  },
];

export default function SelectedWork() {
  return (
    <section className="home-work py-24 bg-[#0B2E33]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10">
          <div>
            <p className="text-[#93B1B5] uppercase tracking-[0.2em] text-sm">Selected work</p>
            <h2 className="mt-3 text-3xl md:text-5xl text-white font-bold">Made by Malik Tanveer</h2>
          </div>
          <Link to="/projects" className="text-[#B8E3E9] inline-flex items-center gap-2 font-semibold">View projects <ArrowUpRight size={18} /></Link>
        </div>
        <div className="grid md:grid-cols-2 gap-6">
          {work.map((project, index) => (
            <article key={project.title} className="rounded-3xl border border-[#93B1B5]/25 bg-gradient-to-br from-[#4F7C82]/35 to-white/5 p-7 md:p-9">
              <p className="text-[#93B1B5] text-sm uppercase tracking-[0.18em]">0{index + 1} / {project.type}</p>
              <h3 className="mt-5 text-2xl md:text-3xl text-white font-bold">{project.title}</h3>
              <p className="mt-4 min-h-14 text-[#B8E3E9] leading-relaxed">{project.description}</p>
              <a href={project.href} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#B8E3E9] text-[#0B2E33] px-5 py-3 font-semibold">
                {project.action} <ExternalLink size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
