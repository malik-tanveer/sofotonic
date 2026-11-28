import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ConfirmDialog, ToastBanner } from "../../components/admin/AdminUI";
import { EmptyState, ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import ServiceIcon from "../../components/ServiceIcon";
import {
  deleteServiceAdmin,
  ensureInitialDataSeeded,
  fetchAllServicesAdmin,
  saveServiceAdmin,
} from "../../lib/cmsService";
import type { ServiceRecord } from "../../types/cms";

export default function AdminServices() {
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ServiceRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const loadServices = async () => {
    setLoading(true);
    setError("");
    try {
      await ensureInitialDataSeeded();
      const list = await fetchAllServicesAdmin();
      setServices(list);
    } catch {
      setError("Could not load services from Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadServices();
  }, []);

  const togglePublished = async (srv: ServiceRecord) => {
    try {
      const updated = { ...srv, published: !srv.published };
      await saveServiceAdmin(updated);
      setServices((prev) => prev.map((s) => (s.id === srv.id ? updated : s)));
      setToast({
        type: "success",
        message: `${srv.title} is now ${updated.published ? "published" : "unpublished"}.`,
      });
    } catch {
      setToast({ type: "error", message: "Failed to update service status." });
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteServiceAdmin(deleteTarget.id, deleteTarget.title);
      setServices((prev) => prev.filter((s) => s.id !== deleteTarget.id));
      setToast({ type: "success", message: `${deleteTarget.title} deleted.` });
    } catch {
      setToast({ type: "error", message: "Failed to delete service." });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  return (
    <AdminLayout
      title="Services Management"
      subtitle="Manage Sofotonic services, features, icons, and display order"
      actions={
        <Link
          to="/admin/services/new"
          className="inline-flex items-center gap-1.5 rounded-lg theme-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
        >
          <Plus size={15} aria-hidden="true" />
          Add Service
        </Link>
      }
    >
      <SEO title="Admin Services" description="Manage Sofotonic services" path="/admin/services" />

      {loading ? (
        <LoadingState label="Loading services..." />
      ) : error ? (
        <ErrorState title="Services Load Error" description={error} onRetry={loadServices} />
      ) : services.length === 0 ? (
        <EmptyState
          title="No services found"
          description="Add your first service to display it on the public Services page."
          actionLabel="Add Service"
          actionTo="/admin/services/new"
        />
      ) : (
        <div className="rounded-xl border theme-border theme-surface overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b theme-border text-xs font-bold uppercase tracking-wider theme-text-muted">
                <th className="py-3.5 px-4">Order</th>
                <th className="py-3.5 px-4">Service</th>
                <th className="py-3.5 px-4">Features</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y theme-border text-sm">
              {services.map((srv) => (
                <tr key={srv.id} className="hover:bg-[#B8E3E9]/10 transition-colors">
                  <td className="py-3.5 px-4 font-semibold theme-text-muted">
                    #{srv.displayOrder}
                  </td>
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-[#0B2E33] text-[#B8E3E9] flex items-center justify-center shrink-0">
                        <ServiceIcon name={srv.iconName} size={18} />
                      </div>
                      <div>
                        <p className="font-bold theme-text">{srv.title}</p>
                        <p className="text-xs theme-text-muted">/services/{srv.slug}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 theme-text-secondary">
                    {srv.features?.length || 0} items
                  </td>
                  <td className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => togglePublished(srv)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        srv.published
                          ? "bg-[#0B2E33] text-[#B8E3E9]"
                          : "border theme-border theme-text-muted"
                      }`}
                    >
                      {srv.published ? (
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
                        to={`/admin/services/edit/${srv.id}`}
                        className="inline-flex items-center gap-1 rounded-lg border theme-border px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
                      >
                        <Edit size={13} aria-hidden="true" />
                        Edit
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(srv)}
                        aria-label={`Delete ${srv.title}`}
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
        title="Delete Service"
        message={`Are you sure you want to delete "${deleteTarget?.title}"?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
