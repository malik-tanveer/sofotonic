import { Link } from "react-router-dom";
import { ArrowLeft, LifeBuoy } from "lucide-react";
import SEO from "../components/SEO";

export default function NotFound() {
  return (
    <main id="main-content" className="theme-bg theme-text min-h-[75vh] flex items-center">
      <SEO
        title="404 — Page Not Found"
        description="The page you are looking for could not be found on Sofotonic."
        path="/404"
      />

      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="w-14 h-14 rounded-2xl bg-[#0B2E33] border border-[#4F7C82]/40 flex items-center justify-center mx-auto mb-6">
          <img src="/logo.png" alt="Sofotonic logo" className="w-8 h-8 object-contain" />
        </div>

        <p className="text-sm font-bold uppercase tracking-widest theme-text-muted">
          Error 404
        </p>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight theme-text">
          Page not found
        </h1>
        <p className="mt-4 text-base theme-text-secondary leading-relaxed">
          The page you requested may have been moved, renamed, or does not exist. Use the
          links below to return home or contact Sofotonic for help.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-6 py-3 text-sm font-semibold transition-colors"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg border theme-border theme-surface px-6 py-3 text-sm font-semibold theme-text hover:border-[#4F7C82] transition-colors"
          >
            <LifeBuoy size={16} aria-hidden="true" />
            Contact Us
          </Link>
        </div>
      </div>
    </main>
  );
}
