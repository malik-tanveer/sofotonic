import { useEffect, useState } from "react";
import { Loader2, Plus, Save, Trash2, Upload } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ToastBanner } from "../../components/admin/AdminUI";
import { ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import {
  DEFAULT_FOOTER_SETTINGS,
  ensureInitialDataSeeded,
  fetchFooterSettings,
  saveFooterSettingsAdmin,
  uploadAdminImage,
} from "../../lib/cmsService";
import type { FooterLinkItem, FooterSettings } from "../../types/cms";

type LinkGroupKey = "navLinks" | "socialLinks" | "legalLinks";

export default function AdminFooter() {
  const [settings, setSettings] = useState<FooterSettings>(DEFAULT_FOOTER_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const loadFooter = async () => {
    setLoading(true);
    setError("");
    try {
      await ensureInitialDataSeeded();
      const data = await fetchFooterSettings();
      setSettings(data);
    } catch {
      setError("Could not load footer settings from Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFooter();
  }, []);

  const updateLinkItem = (
    group: LinkGroupKey,
    id: string,
    patch: Partial<FooterLinkItem>
  ) => {
    setSettings((prev) => ({
      ...prev,
      [group]: prev[group].map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const addLinkItem = (group: LinkGroupKey) => {
    const newItem: FooterLinkItem = {
      id: `${group}-${Date.now()}`,
      label: "New Link",
      url: group === "socialLinks" ? "https://" : "/",
      enabled: true,
      external: group === "socialLinks",
    };
    setSettings((prev) => ({
      ...prev,
      [group]: [...prev[group], newItem],
    }));
  };

  const deleteLinkItem = (group: LinkGroupKey, id: string) => {
    setSettings((prev) => ({
      ...prev,
      [group]: prev[group].filter((item) => item.id !== id),
    }));
  };

  const handleLogoUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploadingLogo(true);
    try {
      const url = await uploadAdminImage(file, "branding");
      setSettings((prev) => ({ ...prev, logoUrl: url }));
      setToast({ type: "success", message: "Footer logo uploaded." });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Logo upload failed.";
      setToast({ type: "error", message: msg });
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings.email.trim() || !settings.phone.trim() || !settings.location.trim()) {
      setToast({
        type: "error",
        message: "Email, phone, and location are required.",
      });
      return;
    }

    setSaving(true);
    try {
      await saveFooterSettingsAdmin(settings);
      setToast({
        type: "success",
        message: "Footer settings saved and live on the public website.",
      });
    } catch {
      setToast({ type: "error", message: "Failed to save footer settings." });
    } finally {
      setSaving(false);
    }
  };

  const renderLinkEditor = (title: string, group: LinkGroupKey) => (
    <section className="rounded-xl border theme-border theme-surface p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold theme-text">{title}</h2>
        <button
          type="button"
          onClick={() => addLinkItem(group)}
          className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
        >
          <Plus size={14} aria-hidden="true" />
          Add Link
        </button>
      </div>

      <div className="space-y-3">
        {settings[group].map((item) => (
          <div
            key={item.id}
            className="grid sm:grid-cols-12 gap-3 items-center rounded-lg border theme-border theme-bg p-3"
          >
            <input
              type="text"
              aria-label="Link label"
              value={item.label}
              onChange={(e) => updateLinkItem(group, item.id, { label: e.target.value })}
              placeholder="Label"
              className="sm:col-span-4 rounded-md border theme-border theme-surface px-3 py-1.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
            <input
              type="text"
              aria-label="Link URL"
              value={item.url}
              onChange={(e) => updateLinkItem(group, item.id, { url: e.target.value })}
              placeholder="URL or /path"
              className="sm:col-span-5 rounded-md border theme-border theme-surface px-3 py-1.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
            <div className="sm:col-span-3 flex items-center justify-end gap-3">
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold theme-text cursor-pointer">
                <input
                  type="checkbox"
                  checked={item.enabled}
                  onChange={(e) =>
                    updateLinkItem(group, item.id, { enabled: e.target.checked })
                  }
                  className="accent-[#4F7C82]"
                />
                Active
              </label>
              <button
                type="button"
                onClick={() => deleteLinkItem(group, item.id)}
                aria-label={`Remove ${item.label}`}
                className="p-1.5 rounded-md text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
              >
                <Trash2 size={14} aria-hidden="true" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <AdminLayout
      title="Footer Management"
      subtitle="Control global footer brand details, contact channels, and navigation links"
    >
      <SEO title="Admin Footer" description="Manage Sofotonic footer" path="/admin/footer" />

      {loading ? (
        <LoadingState label="Loading footer settings..." />
      ) : error ? (
        <ErrorState title="Footer Load Error" description={error} onRetry={loadFooter} />
      ) : (
        <form onSubmit={handleSave} className="max-w-4xl space-y-6">
          {/* Brand Details */}
          <section className="rounded-xl border theme-border theme-surface p-6 space-y-5">
            <h2 className="text-base font-bold theme-text">Brand Details</h2>
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Footer Logo URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={settings.logoUrl}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, logoUrl: e.target.value }))
                  }
                  className="flex-1 rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-2 text-xs font-semibold theme-text cursor-pointer hover:border-[#4F7C82]">
                  <Upload size={14} aria-hidden="true" />
                  {uploadingLogo ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleLogoUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Brand Description
              </label>
              <textarea
                rows={2}
                value={settings.brandDescription}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, brandDescription: e.target.value }))
                }
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Copyright Text
              </label>
              <input
                type="text"
                value={settings.copyrightText}
                onChange={(e) =>
                  setSettings((prev) => ({ ...prev, copyrightText: e.target.value }))
                }
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </section>

          {/* Contact Details */}
          <section className="rounded-xl border theme-border theme-surface p-6 space-y-5">
            <h2 className="text-base font-bold theme-text">Contact Details</h2>
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-semibold theme-text mb-1.5">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={settings.email}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, email: e.target.value }))
                  }
                  className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold theme-text mb-1.5">
                  Phone *
                </label>
                <input
                  type="text"
                  required
                  value={settings.phone}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold theme-text mb-1.5">
                  WhatsApp URL *
                </label>
                <input
                  type="url"
                  required
                  value={settings.whatsappUrl}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, whatsappUrl: e.target.value }))
                  }
                  className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold theme-text mb-1.5">
                  Location *
                </label>
                <input
                  type="text"
                  required
                  value={settings.location}
                  onChange={(e) =>
                    setSettings((prev) => ({ ...prev, location: e.target.value }))
                  }
                  className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {renderLinkEditor("Navigation Links", "navLinks")}
          {renderLinkEditor("Social Links", "socialLinks")}
          {renderLinkEditor("Legal Links", "legalLinks")}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-6 py-3 text-sm font-semibold disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <Save size={16} aria-hidden="true" />
              )}
              {saving ? "Saving Changes..." : "Save Footer Settings"}
            </button>
          </div>
        </form>
      )}

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
