import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Save, Upload } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ToastBanner } from "../../components/admin/AdminUI";
import { ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import {
  fetchServiceByIdAdmin,
  saveServiceAdmin,
  uploadAdminImage,
} from "../../lib/cmsService";
import type { ServiceIconName } from "../../types/cms";

const ICONS: ServiceIconName[] = [
  "Globe",
  "Smartphone",
  "Palette",
  "Share2",
  "TrendingUp",
  "ShoppingBag",
  "Layers",
];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminServiceForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const [title, setTitle] = useState("");
  const [shortTitle, setShortTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [tagline, setTagline] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [description, setDescription] = useState("");
  const [iconName, setIconName] = useState<ServiceIconName>("Globe");
  const [imageUrl, setImageUrl] = useState("");
  const [highlightsText, setHighlightsText] = useState("");
  const [benefitsText, setBenefitsText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [published, setPublished] = useState(true);
  const [createdAt, setCreatedAt] = useState<string | undefined>(undefined);
  const [existingExtra, setExistingExtra] = useState<{
    process: { step: string; detail: string }[];
    faqs: { q: string; a: string }[];
    relatedSlugs: string[];
  }>({ process: [], faqs: [], relatedSlugs: [] });

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const srv = await fetchServiceByIdAdmin(id);
        if (!mounted) return;
        if (!srv) {
          setLoadError("Service not found in Firestore.");
        } else {
          setTitle(srv.title);
          setShortTitle(srv.shortTitle);
          setSlug(srv.slug);
          setTagline(srv.tagline);
          setShortDesc(srv.shortDesc);
          setDescription(srv.description);
          setIconName(srv.iconName || "Globe");
          setImageUrl(srv.imageUrl || "");
          setHighlightsText((srv.highlights || []).join("\n"));
          setBenefitsText((srv.benefits || []).join("\n"));
          setFeaturesText(
            (srv.features || []).map((f) => `${f.title} | ${f.detail}`).join("\n")
          );
          setDisplayOrder(srv.displayOrder ?? 1);
          setPublished(srv.published);
          setCreatedAt(srv.createdAt);
          setExistingExtra({
            process: srv.process || [],
            faqs: srv.faqs || [],
            relatedSlugs: srv.relatedSlugs || [],
          });
        }
      } catch {
        if (mounted) setLoadError("Could not load service details.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleImageUpload = async (file: File | undefined) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadAdminImage(file, "services");
      setImageUrl(url);
      setToast({ type: "success", message: "Service image uploaded." });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Image upload failed.";
      setToast({ type: "error", message: msg });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSlug = (slug || slugify(title)).trim();
    if (!title.trim() || !finalSlug || !shortDesc.trim()) {
      setToast({
        type: "error",
        message: "Service title, slug, and short description are required.",
      });
      return;
    }

    const parsedFeatures = featuresText
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [featTitle, ...rest] = line.split("|");
        return {
          title: featTitle.trim(),
          detail: rest.join("|").trim() || featTitle.trim(),
        };
      });

    setSaving(true);
    try {
      await saveServiceAdmin({
        id: id || finalSlug,
        slug: finalSlug,
        title: title.trim(),
        shortTitle: shortTitle.trim() || title.trim(),
        tagline: tagline.trim() || shortDesc.trim(),
        shortDesc: shortDesc.trim(),
        description: description.trim() || shortDesc.trim(),
        iconName,
        imageUrl: imageUrl.trim(),
        highlights: highlightsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        benefits: benefitsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        features: parsedFeatures,
        process: existingExtra.process,
        faqs: existingExtra.faqs,
        relatedSlugs: existingExtra.relatedSlugs,
        displayOrder: Number(displayOrder) || 1,
        published,
        createdAt,
      });
      navigate("/admin/services", { replace: true });
    } catch {
      setToast({ type: "error", message: "Could not save service to Firestore." });
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title={isEdit ? `Edit Service: ${title || "Loading..."}` : "Add New Service"}
      subtitle="Configure service details, icon, features, and visibility"
      actions={
        <Link
          to="/admin/services"
          className="inline-flex items-center gap-1.5 rounded-lg border theme-border theme-bg px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back
        </Link>
      }
    >
      <SEO
        title={isEdit ? "Edit Service" : "Add Service"}
        description="Manage Sofotonic service"
        path={isEdit ? `/admin/services/edit/${id}` : "/admin/services/new"}
      />

      {loading ? (
        <LoadingState label="Loading service..." />
      ) : loadError ? (
        <ErrorState title="Service Load Error" description={loadError} />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl rounded-xl border theme-border theme-surface p-6 md:p-8 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Service Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  if (!isEdit) {
                    setSlug(slugify(e.target.value));
                    setShortTitle(e.target.value);
                  }
                }}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                URL Slug *
              </label>
              <input
                type="text"
                required
                disabled={isEdit}
                value={slug}
                onChange={(e) => setSlug(slugify(e.target.value))}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text disabled:opacity-60 focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Short Title
              </label>
              <input
                type="text"
                value={shortTitle}
                onChange={(e) => setShortTitle(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Icon
              </label>
              <select
                value={iconName}
                onChange={(e) => setIconName(e.target.value as ServiceIconName)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              >
                {ICONS.map((ic) => (
                  <option key={ic} value={ic}>
                    {ic}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Display Order
              </label>
              <input
                type="number"
                min={1}
                value={displayOrder}
                onChange={(e) => setDisplayOrder(Number(e.target.value))}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold theme-text mb-1.5">
              Tagline
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold theme-text mb-1.5">
              Short Description *
            </label>
            <textarea
              rows={2}
              required
              value={shortDesc}
              onChange={(e) => setShortDesc(e.target.value)}
              className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold theme-text mb-1.5">
              Full Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold theme-text mb-1.5">
              Service Image URL <span className="text-xs font-normal theme-text-muted">(optional)</span>
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                placeholder="https://..."
                className="flex-1 rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
              <label className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-2 text-xs font-semibold theme-text cursor-pointer hover:border-[#4F7C82]">
                <Upload size={14} aria-hidden="true" />
                {uploading ? "Uploading..." : "Upload"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleImageUpload(e.target.files?.[0])}
                />
              </label>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Highlights <span className="text-xs font-normal theme-text-muted">(one per line)</span>
              </label>
              <textarea
                rows={4}
                value={highlightsText}
                onChange={(e) => setHighlightsText(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Key Benefits <span className="text-xs font-normal theme-text-muted">(one per line)</span>
              </label>
              <textarea
                rows={4}
                value={benefitsText}
                onChange={(e) => setBenefitsText(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold theme-text mb-1.5">
              Features <span className="text-xs font-normal theme-text-muted">(Title | Description, one per line)</span>
            </label>
            <textarea
              rows={5}
              value={featuresText}
              onChange={(e) => setFeaturesText(e.target.value)}
              placeholder="Responsive Websites | Fluid layouts across mobile, tablet, and desktop."
              className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm font-semibold theme-text cursor-pointer">
            <input
              type="checkbox"
              checked={published}
              onChange={(e) => setPublished(e.target.checked)}
              className="w-4 h-4 accent-[#4F7C82]"
            />
            Published on public Services page
          </label>

          <div className="pt-4 border-t theme-border flex justify-end gap-3">
            <Link
              to="/admin/services"
              className="rounded-lg border theme-border px-4 py-2.5 text-sm font-semibold theme-text hover:border-[#4F7C82]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-5 py-2.5 text-sm font-semibold disabled:opacity-60"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" aria-hidden="true" />
              ) : (
                <Save size={16} aria-hidden="true" />
              )}
              {saving ? "Saving..." : "Save Service"}
            </button>
          </div>
        </form>
      )}

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
