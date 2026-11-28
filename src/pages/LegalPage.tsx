import { Link } from "react-router-dom";
import SEO from "../components/SEO";
import { BRAND } from "../data/siteData";

export type LegalDocType = "privacy" | "terms" | "cookies" | "disclaimer";

interface LegalSection {
  heading: string;
  body: string[];
}

const LEGAL_DOCS: Record<
  LegalDocType,
  {
    title: string;
    path: string;
    description: string;
    updated: string;
    sections: LegalSection[];
  }
> = {
  privacy: {
    title: "Privacy Policy",
    path: "/privacy-policy",
    description:
      "How Sofotonic collects, uses, and protects information shared through this website and contact forms.",
    updated: "2026",
    sections: [
      {
        heading: "1. Information Collected",
        body: [
          "Sofotonic only collects personal information that you voluntarily provide—such as your name, email address, phone number, and project details when submitting an inquiry or contacting us directly.",
        ],
      },
      {
        heading: "2. Contact Form Information",
        body: [
          "Details submitted through our Contact or Get Started forms are used solely to review your inquiry, respond to your message, and discuss potential or ongoing project work.",
        ],
      },
      {
        heading: "3. Cookies & Analytics",
        body: [
          "This website uses minimal essential browser storage (such as saving your light/dark theme preference) as required for reliable delivery. For full details, please review our Cookie Policy.",
        ],
      },
      {
        heading: "4. How Information Is Used",
        body: [
          "We use your contact information exclusively to communicate with you, prepare project proposals, and deliver requested digital services. Sofotonic does not sell or rent personal data to third parties.",
        ],
      },
      {
        heading: "5. Data Security",
        body: [
          "We take reasonable technical precautions to protect communications and inquiry records. However, no internet transmission is completely immune to risk.",
        ],
      },
      {
        heading: "6. Third-Party Services",
        body: [
          "Our contact forms use EmailJS to deliver inquiries to our studio inbox, and external links (such as WhatsApp, GitHub, or LinkedIn) are governed by their respective platforms' privacy policies.",
        ],
      },
      {
        heading: "7. User Rights",
        body: [
          "You may request access to, correction of, or deletion of personal inquiry details you have sent to Sofotonic at any time by emailing us.",
        ],
      },
      {
        heading: "8. Contact Information",
        body: [
          `For privacy questions or data requests, email ${BRAND.email} or call ${BRAND.phone} (${BRAND.location}).`,
        ],
      },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    path: "/terms-and-conditions",
    description:
      "Terms and conditions governing website usage, project agreements, intellectual property, and payments at Sofotonic.",
    updated: "2026",
    sections: [
      {
        heading: "1. Website Usage",
        body: [
          "By accessing and using the Sofotonic website, you agree to use it lawfully and not attempt to disrupt its availability, security, or content.",
        ],
      },
      {
        heading: "2. Services & Project Agreements",
        body: [
          "All client services—including web development, mobile apps, design, e-commerce, and marketing—are governed by the written scope, timeline, and terms agreed upon for each project.",
        ],
      },
      {
        heading: "3. Intellectual Property",
        body: [
          "All Sofotonic branding, logos, copy, and proprietary product concepts (including SmartBiz OS, ESTAVO, Sofomsg, and Sofotonic Brief) belong to Sofotonic unless otherwise stated in a client agreement.",
        ],
      },
      {
        heading: "4. User Responsibilities",
        body: [
          "Clients and visitors are responsible for ensuring that content, assets, and materials they provide for projects do not infringe third-party rights.",
        ],
      },
      {
        heading: "5. Payments & Project Scope",
        body: [
          "Project pricing, payment milestones, and revision limits are defined before work begins. Additional features outside the agreed scope may require a separate estimate.",
        ],
      },
      {
        heading: "6. Limitation of Liability",
        body: [
          "Sofotonic provides this website and its informational content on an 'as is' basis and is not liable for indirect or consequential damages arising from website use.",
        ],
      },
      {
        heading: "7. External Links",
        body: [
          "Links to external websites or platforms are provided for convenience. Sofotonic is not responsible for the content or practices of third-party websites.",
        ],
      },
      {
        heading: "8. Contact Information",
        body: [`Questions regarding these terms can be sent to ${BRAND.email}.`],
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    path: "/cookie-policy",
    description:
      "Information about cookies and browser storage used on the Sofotonic website.",
    updated: "2026",
    sections: [
      {
        heading: "1. What Are Cookies?",
        body: [
          "Cookies and local storage are small data entries saved in your browser to remember preferences or support basic functionality.",
        ],
      },
      {
        heading: "2. How Sofotonic Uses Browser Storage",
        body: [
          "Sofotonic stores your selected light or dark theme preference locally in your browser so the interface loads consistently across visits. We avoid intrusive tracking.",
        ],
      },
      {
        heading: "3. Managing Cookies",
        body: [
          "You can clear or disable cookies and local storage at any time through your browser settings.",
        ],
      },
      {
        heading: "4. Questions",
        body: [`If you have questions about this Cookie Policy, contact ${BRAND.email}.`],
      },
    ],
  },
  disclaimer: {
    title: "Disclaimer",
    path: "/disclaimer",
    description:
      "General informational disclaimer for the Sofotonic website, services, and digital products.",
    updated: "2026",
    sections: [
      {
        heading: "1. General Information",
        body: [
          "All content on the Sofotonic website is provided for general informational purposes regarding our studio services and digital products.",
        ],
      },
      {
        heading: "2. Service & Product Changes",
        body: [
          "Service descriptions, product features (including SmartBiz OS, ESTAVO, Sofomsg, and Sofotonic Brief), and availability may be updated or refined over time without prior notice.",
        ],
      },
      {
        heading: "3. No Guaranteed Outcomes",
        body: [
          "While we apply industry best practices in engineering, UX, and SEO, specific business or search ranking outcomes depend on market conditions and client-specific factors.",
        ],
      },
      {
        heading: "4. Contact",
        body: [`For clarifications, please contact ${BRAND.email}.`],
      },
    ],
  },
};

export default function LegalPage({ type }: { type: LegalDocType }) {
  const doc = LEGAL_DOCS[type];

  return (
    <main id="main-content">
      <SEO title={doc.title} description={doc.description} path={doc.path} />

      <section className="bg-[#0B2E33] dark:bg-[#06181B] text-white py-14 md:py-20 border-b border-[#4F7C82]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-[#B8E3E9]">
            Legal · Updated {doc.updated}
          </p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight">{doc.title}</h1>
          <p className="mt-3 text-base text-[#E6F4F6]/85">{doc.description}</p>
        </div>
      </section>

      <section className="py-14 md:py-20 theme-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border theme-border theme-surface p-8 md:p-10 space-y-8">
            {doc.sections.map((section) => (
              <div key={section.heading}>
                <h2 className="text-lg font-bold theme-text">{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-2 text-sm sm:text-base theme-text-secondary leading-relaxed"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            ))}

            <div className="pt-6 border-t theme-border flex flex-wrap gap-5 text-sm">
              <Link to="/contact" className="font-semibold theme-text-muted hover:theme-text">
                Contact
              </Link>
              <Link to="/help" className="font-semibold theme-text-muted hover:theme-text">
                Help &amp; Support
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
