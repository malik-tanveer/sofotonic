import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Loader2, Save, Upload } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ToastBanner } from "../../components/admin/AdminUI";
import { ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import {
  fetchProjectByIdAdmin,
  saveProjectAdmin,
  uploadAdminImage,
} from "../../lib/cmsService";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function AdminProjectForm() {
  const { id } = useParams<{ id: string }>();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [category, setCategory] = useState("");
  const [tagline, setTagline] = useState("");
  const [shortDesc, setShortDesc] = useState("");
  const [overview, setOverview] = useState("");
  const [purpose, setPurpose] = useState("");
  const [statusLabel, setStatusLabel] = useState("Sofotonic Product");
  const [liveUrl, setLiveUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [logoUrl, setLogoUrl] = useState("/logo.png");
  const [coverImageUrl, setCoverImageUrl] = useState("");
  const [screenshotsText, setScreenshotsText] = useState("");
  const [featuresText, setFeaturesText] = useState("");
  const [techStackText, setTechStackText] = useState("");
  const [audienceText, setAudienceText] = useState("");
  const [displayOrder, setDisplayOrder] = useState(1);
  const [published, setPublished] = useState(true);
  const [featured, setFeatured] = useState(false);
  const [createdAt, setCreatedAt] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!id) return;
    let mounted = true;
    (async () => {
      setLoading(true);
      try {
        const proj = await fetchProjectByIdAdmin(id);
        if (!mounted) return;
        if (!proj) {
          setLoadError("Project not found in Firestore.");
        } else {
          setName(proj.name);
          setSlug(proj.slug);
          setCategory(proj.category);
          setTagline(proj.tagline);
          setShortDesc(proj.shortDesc);
          setOverview(proj.overview);
          setPurpose(proj.purpose);
          setStatusLabel(proj.statusLabel || "Sofotonic Product");
          setLiveUrl(proj.liveUrl || "");
          setGithubUrl(proj.githubUrl || "");
          setLogoUrl(proj.logoUrl || "/logo.png");
          setCoverImageUrl(proj.coverImageUrl || "");
          setScreenshotsText((proj.screenshots || []).join("\n"));
          setFeaturesText((proj.keyFeatures || []).join("\n"));
          setTechStackText((proj.techStack || []).join(", "));
          setAudienceText((proj.audience || []).join("\n"));
          setDisplayOrder(proj.displayOrder ?? 1);
          setPublished(proj.published);
          setFeatured(proj.featured);
          setCreatedAt(proj.createdAt);
        }
      } catch {
        if (mounted) setLoadError("Could not load project details.");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [id]);

  const handleImageUpload = async (
    file: File | undefined,
    target: "logo" | "cover" | "screenshot"
  ) => {
    if (!file) return;
    setUploadingField(target);
    try {
      const url = await uploadAdminImage(file, "projects");
      if (target === "logo") setLogoUrl(url);
      if (target === "cover") setCoverImageUrl(url);
      if (target === "screenshot") {
        setScreenshotsText((prev) => (prev.trim() ? `${prev.trim()}\n${url}` : url));
      }
      setToast({ type: "success", message: "Image uploaded to Firebase Storage." });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Image upload failed.";
      setToast({ type: "error", message: msg });
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalSlug = (slug || slugify(name)).trim();
    if (!name.trim() || !finalSlug || !category.trim() || !shortDesc.trim()) {
      setToast({
        type: "error",
        message: "Name, slug, category, and short description are required.",
      });
      return;
    }

    setSaving(true);
    try {
      await saveProjectAdmin({
        id: id || finalSlug,
        slug: finalSlug,
        name: name.trim(),
        category: category.trim(),
        tagline: tagline.trim() || shortDesc.trim(),
        shortDesc: shortDesc.trim(),
        overview: overview.trim() || shortDesc.trim(),
        purpose: purpose.trim() || shortDesc.trim(),
        statusLabel: statusLabel.trim() || "Sofotonic Product",
        liveUrl: liveUrl.trim(),
        githubUrl: githubUrl.trim(),
        logoUrl: logoUrl.trim() || "/logo.png",
        coverImageUrl: coverImageUrl.trim(),
        screenshots: screenshotsText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        keyFeatures: featuresText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        techStack: techStackText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        audience: audienceText
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean),
        highlights: [],
        displayOrder: Number(displayOrder) || 1,
        published,
        featured,
        createdAt,
      });
      navigate("/admin/projects", { replace: true });
    } catch {
      setToast({ type: "error", message: "Could not save project to Firestore." });
      setSaving(false);
    }
  };

  return (
    <AdminLayout
      title={isEdit ? `Edit Project: ${name || "Loading..."}` : "Add New Project"}
      subtitle="Configure project details, media, features, and visibility"
      actions={
        <Link
          to="/admin/projects"
          className="inline-flex items-center gap-1.5 rounded-lg border theme-border theme-bg px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back
        </Link>
      }
    >
      <SEO
        title={isEdit ? "Edit Project" : "Add Project"}
        description="Manage Sofotonic project"
        path={isEdit ? `/admin/projects/edit/${id}` : "/admin/projects/new"}
      />

      {loading ? (
        <LoadingState label="Loading project..." />
      ) : loadError ? (
        <ErrorState title="Project Load Error" description={loadError} />
      ) : (
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl rounded-xl border theme-border theme-surface p-6 md:p-8 space-y-6"
        >
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Project Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (!isEdit) setSlug(slugify(e.target.value));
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

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Category *
              </label>
              <input
                type="text"
                required
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Business Management & Workspace Platform"
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Status Label
              </label>
              <input
                type="text"
                value={statusLabel}
                onChange={(e) => setStatusLabel(e.target.value)}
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

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Detailed Overview
              </label>
              <textarea
                rows={4}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Purpose &amp; Problem Solved
              </label>
              <textarea
                rows={4}
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          {/* URLs */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Live Website URL <span className="text-xs font-normal theme-text-muted">(optional)</span>
              </label>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                GitHub URL <span className="text-xs font-normal theme-text-muted">(optional)</span>
              </label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          {/* Media Uploads */}
          <div className="grid sm:grid-cols-2 gap-5 pt-2 border-t theme-border">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Project Logo URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={logoUrl}
                  onChange={(e) => setLogoUrl(e.target.value)}
                  className="flex-1 rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-2 text-xs font-semibold theme-text cursor-pointer hover:border-[#4F7C82]">
                  <Upload size={14} aria-hidden="true" />
                  {uploadingField === "logo" ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e.target.files?.[0], "logo")}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Cover Image URL
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="flex-1 rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                />
                <label className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-2 text-xs font-semibold theme-text cursor-pointer hover:border-[#4F7C82]">
                  <Upload size={14} aria-hidden="true" />
                  {uploadingField === "cover" ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    className="sr-only"
                    onChange={(e) => handleImageUpload(e.target.files?.[0], "cover")}
                  />
                </label>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-semibold theme-text">
                Screenshot URLs <span className="text-xs font-normal theme-text-muted">(one per line)</span>
              </label>
              <label className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-1 text-xs font-semibold theme-text cursor-pointer hover:border-[#4F7C82]">
                <Upload size={13} aria-hidden="true" />
                {uploadingField === "screenshot" ? "Uploading..." : "Upload Screenshot"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) => handleImageUpload(e.target.files?.[0], "screenshot")}
                />
              </label>
            </div>
            <textarea
              rows={2}
              value={screenshotsText}
              onChange={(e) => setScreenshotsText(e.target.value)}
              placeholder="https://..."
              className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            />
          </div>

          {/* Features, Tech, Audience */}
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Key Features <span className="text-xs font-normal theme-text-muted">(one per line)</span>
              </label>
              <textarea
                rows={4}
                value={featuresText}
                onChange={(e) => setFeaturesText(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Target Audience <span className="text-xs font-normal theme-text-muted">(one per line)</span>
              </label>
              <textarea
                rows={4}
                value={audienceText}
                onChange={(e) => setAudienceText(e.target.value)}
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-semibold theme-text mb-1.5">
                Technologies <span className="text-xs font-normal theme-text-muted">(comma-separated)</span>
              </label>
              <input
                type="text"
                value={techStackText}
                onChange={(e) => setTechStackText(e.target.value)}
                placeholder="React, TypeScript, Firebase"
                className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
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

          {/* Toggles */}
          <div className="flex flex-wrap gap-6 pt-2">
            <label className="inline-flex items-center gap-2.5 text-sm font-semibold theme-text cursor-pointer">
              <input
                type="checkbox"
                checked={published}
                onChange={(e) => setPublished(e.target.checked)}
                className="w-4 h-4 accent-[#4F7C82]"
              />
              Published on public website
            </label>

            <label className="inline-flex items-center gap-2.5 text-sm font-semibold theme-text cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="w-4 h-4 accent-[#4F7C82]"
              />
              Featured on Home page
            </label>
          </div>

          <div className="pt-4 border-t theme-border flex justify-end gap-3">
            <Link
              to="/admin/projects"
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
              {saving ? "Saving..." : "Save Project"}
            </button>
          </div>
        </form>
      )}

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
