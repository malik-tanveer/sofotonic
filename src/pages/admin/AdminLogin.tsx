import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import SEO from "../../components/SEO";
import { useAuth } from "../../context/authContextDef";
import { isFirebaseConfigured } from "../../lib/firebase";

export default function AdminLogin() {
  const navigate = useNavigate();
  const { user, isAdmin, loading, authError, login, clearAuthError } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState("");

  if (!loading && user && isAdmin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError("");
    clearAuthError();

    if (!email.trim() || !password) {
      setLocalError("Please enter your email address and password.");
      return;
    }

    setSubmitting(true);
    const ok = await login(email, password);
    setSubmitting(false);

    if (ok) {
      navigate("/admin", { replace: true });
    }
  };

  const displayError = localError || authError;

  return (
    <main className="min-h-screen theme-bg theme-text flex items-center justify-center px-4 py-12">
      <SEO
        title="Admin Login"
        description="Authorized administrator sign-in for Sofotonic."
        path="/admin/login"
      />

      <div className="w-full max-w-md rounded-xl border theme-border theme-surface p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-xl bg-[#0B2E33] flex items-center justify-center shrink-0">
            <img src="/logo.png" alt="Sofotonic logo" className="w-7 h-7 object-contain" />
          </div>
          <div>
            <h1 className="text-xl font-bold theme-text">Sofotonic Admin</h1>
            <p className="text-xs theme-text-muted">Authorized access only</p>
          </div>
        </div>

        {!isFirebaseConfigured && (
          <div
            role="alert"
            className="mb-5 rounded-lg border border-amber-400/60 bg-amber-50 dark:bg-amber-950/40 p-3.5 text-xs text-amber-900 dark:text-amber-200 leading-relaxed"
          >
            Firebase environment variables are not configured yet. Add your{" "}
            <code>VITE_FIREBASE_*</code> values to <code>.env</code> and restart the
            app to enable admin authentication.
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="admin-email"
              className="block text-sm font-semibold theme-text mb-1.5"
            >
              Email Address
            </label>
            <input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@sofotonic.com"
              className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="block text-sm font-semibold theme-text mb-1.5"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full rounded-lg border theme-border theme-bg px-4 py-3 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          {displayError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-400 bg-red-50 dark:bg-red-950/50 p-3 text-xs text-red-800 dark:text-red-200"
            >
              <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
              <span>{displayError}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg theme-btn-primary px-5 py-3 text-sm font-semibold disabled:opacity-60 transition-colors"
          >
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                Signing in...
              </>
            ) : (
              <>
                <Lock size={15} aria-hidden="true" />
                Login
              </>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}
