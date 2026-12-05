import { ExternalLink, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const projects = [
  {
    title: "Malik Tanveer — Developer Portfolio",
    type: "Personal portfolio",
    description: "A personal portfolio presenting Malik's work, development focus, and ways to get in touch.",
    href: "https://tanveer-49ddc.web.app/",
    label: "View portfolio",
  },
  {
    title: "Sofotonic — Digital Studio Website",
    type: "Studio website",
    description: "The Sofotonic website: a home for the studio's services, project enquiries, and developer profile.",
    href: "https://sofotonic.com",
    label: "Visit Sofotonic",
  },
  {
    title: "SmartBiz OS — Business Workspace",
    type: "Live SaaS product",
    description: "A responsive business workspace built by Malik Tanveer for products and stock, customers, smart receipts, and sales analytics. It uses React, TypeScript, Firebase Authentication, and Cloud Firestore sync when configured.",
    href: "https://smartbiz-os-92c8b.web.app/",
    label: "Explore SmartBiz OS",
  },
];

export default function Projects() {
  return (
    <main className="min-h-screen bg-[#0B2E33] text-white pt-32 pb-24">
      <section className="max-w-6xl mx-auto px-6">
        <p className="text-[#B8E3E9] uppercase tracking-[0.25em] text-sm font-semibold">Selected work</p>
        <h1 className="mt-5 text-4xl md:text-6xl font-bold">Projects & portfolio</h1>
        <p className="mt-6 text-[#B8E3E9] text-lg max-w-3xl leading-relaxed">
          A short, growing collection of live digital work by Malik Tanveer. Each project links to its public website so you can explore it directly.
        </p>
        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <article key={project.title} className="rounded-3xl border border-[#93B1B5]/30 bg-[#4F7C82]/15 p-7 md:p-9">
              <div className="aspect-[16/9] rounded-2xl border border-[#93B1B5]/20 bg-gradient-to-br from-[#4F7C82]/60 via-[#0B2E33] to-[#B8E3E9]/20 p-6 flex items-end">
                <span className="text-[#B8E3E9] text-sm tracking-[0.2em]">PROJECT 0{index + 1}</span>
              </div>
              <p className="mt-7 text-[#93B1B5] text-sm font-medium">{project.type}</p>
              <h2 className="mt-2 text-2xl font-bold">{project.title}</h2>
              <p className="mt-3 text-[#B8E3E9] leading-relaxed">{project.description}</p>
              <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-6 text-[#B8E3E9] font-semibold hover:text-white transition">
                {project.label}<ExternalLink size={17} />
              </a>
            </article>
          ))}
        </div>
        <div className="mt-16 rounded-3xl border border-[#93B1B5]/25 bg-white/5 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div><h2 className="text-2xl font-bold">Have a project in mind?</h2><p className="mt-2 text-[#B8E3E9]">Talk directly with Malik about your goals and timeline.</p></div>
          <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-[#B8E3E9] text-[#0B2E33] px-6 py-3 font-bold">Start a conversation <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
