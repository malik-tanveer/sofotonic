import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit, Eye, EyeOff, Plus, Star, Trash2 } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ConfirmDialog, ToastBanner } from "../../components/admin/AdminUI";
import { EmptyState, ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import {
  deleteProjectAdmin,
  ensureInitialDataSeeded,
  fetchAllProjectsAdmin,
  saveProjectAdmin,
} from "../../lib/cmsService";
import type { ProjectRecord } from "../../types/cms";

export default function AdminProjects() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ProjectRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const loadProjects = async () => {
    setLoading(true);
    setError("");
    try {
      await ensureInitialDataSeeded();
      const list = await fetchAllProjectsAdmin();
      setProjects(list);
    } catch {
      setError("Could not load projects from Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const togglePublished = async (proj: ProjectRecord) => {
    try {
      const updated = { ...proj, published: !proj.published };
      await saveProjectAdmin(updated);
      setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
      setToast({
        type: "success",
        message: `${proj.name} is now ${updated.published ? "published" : "unpublished"}.`,
      });
    } catch {
      setToast({ type: "error", message: "Failed to update project visibility." });
    }
  };

  const toggleFeatured = async (proj: ProjectRecord) => {
    try {
      const updated = { ...proj, featured: !proj.featured };
      await saveProjectAdmin(updated);
      setProjects((prev) => prev.map((p) => (p.id === proj.id ? updated : p)));
    } catch {
      setToast({ type: "error", message: "Failed to update featured state." });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteProjectAdmin(deleteTarget.id, deleteTarget.name);
      setProjects((prev) => prev.filter((p) => p.id !== deleteTarget.id));
      setToast({ type: "success", message: `${deleteTarget.name} deleted.` });
    } catch {
      setToast({ type: "error", message: "Failed to delete project." });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <AdminLayout
      title="Projects Management"
      subtitle="Create, edit, publish, and organize Sofotonic projects"
      actions={
        <Link
          to="/admin/projects/new"
          className="inline-flex items-center gap-1.5 rounded-lg theme-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
        >
          <Plus size={15} aria-hidden="true" />
          Add Project
        </Link>
      }
    >
      <SEO title="Admin Projects" description="Manage Sofotonic projects" path="/admin/projects" />

      {loading ? (
        <LoadingState label="Loading projects..." />
      ) : error ? (
        <ErrorState title="Projects Load Error" description={error} onRetry={loadProjects} />
      ) : projects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="Add your first Sofotonic project to publish it to the website."
          actionLabel="Add Project"
          actionTo="/admin/projects/new"
        />
      ) : (
        <div className="rounded-xl border theme-border theme-surface overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[680px]">
            <thead>
              <tr className="border-b theme-border text-xs font-bold uppercase tracking-wider theme-text-muted">
                <th className="py-3.5 px-4">Order</th>
                <th className="py-3.5 px-4">Project</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Featured</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y theme-border text-sm">
              {projects.map((proj) => (
                <tr key={proj.id} className="hover:bg-[#B8E3E9]/10 transition-colors">
                  <td className="py-3.5 px-4 font-semibold theme-text-muted">
                    #{proj.displayOrder}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={proj.logoUrl || "/logo.png"}
                        alt=""
                        className="w-8 h-8 rounded-md object-contain bg-[#0B2E33] p-1 shrink-0"
                      />
                      <div>
                        <p className="font-bold theme-text">{proj.name}</p>
                        <p className="text-xs theme-text-muted">/projects/{proj.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 theme-text-secondary">{proj.category}</td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(proj)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold border transition-colors ${
                        proj.featured
                          ? "border-[#4F7C82] bg-[#B8E3E9]/35 dark:bg-[#4F7C82]/30 theme-text"
                          : "theme-border theme-text-muted"
                      }`}
                    >
                      <Star size={12} aria-hidden="true" />
                      {proj.featured ? "Featured" : "Standard"}
                    </button>
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => togglePublished(proj)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        proj.published
                          ? "bg-[#0B2E33] text-[#B8E3E9]"
                          : "border theme-border theme-text-muted"
                      }`}
                    >
                      {proj.published ? (
                        <>
                          <Eye size={12} aria-hidden="true" /> Published
                        </>
                      ) : (
                        <>
                          <EyeOff size={12} aria-hidden="true" /> Draft
                        </>
                      )}
                    </button>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <Link
                        to={`/admin/projects/edit/${proj.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border theme-border px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
                      >
                        <Edit size={13} aria-hidden="true" />
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(proj)}
                        aria-label={`Delete ${proj.name}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-300 px-2.5 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                      >
                        <Trash2 size={13} aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Project"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? It will be removed from Firestore and the public website.`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
