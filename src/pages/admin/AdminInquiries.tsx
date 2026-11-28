import { useEffect, useMemo, useState } from "react";
import {
  Check,
  Eye,
  Mail,
  MessageCircle,
  Phone,
  Search,
  Trash2,
} from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import { ConfirmDialog, ToastBanner } from "../../components/admin/AdminUI";
import { EmptyState, ErrorState, LoadingState } from "../../components/LoadingState";
import SEO from "../../components/SEO";
import {
  deleteInquiryAdmin,
  fetchAllInquiriesAdmin,
  updateInquiryAdmin,
} from "../../lib/cmsService";
import type { InquiryRecord, InquiryStatus } from "../../types/cms";

const STATUS_OPTIONS: InquiryStatus[] = [
  "New",
  "Reviewed",
  "In Discussion",
  "In Progress",
  "Completed",
  "Rejected",
];

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | InquiryStatus>("All");
  const [dateFilter, setDateFilter] = useState<"all" | "today" | "7d" | "30d">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [savingNotes, setSavingNotes] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<InquiryRecord | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; message: string } | null>(
    null
  );

  const loadInquiries = async () => {
    setLoading(true);
    setError("");
    try {
      const list = await fetchAllInquiriesAdmin();
      setInquiries(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].id);
        setNotesDraft(list[0].adminNotes || "");
      }
    } catch {
      setError("Failed to load client inquiries from Firestore.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const now = Date.now();
    return inquiries.filter((inq) => {
      if (statusFilter !== "All" && inq.status !== statusFilter) return false;
      if (q) {
        const matches =
          inq.fullName.toLowerCase().includes(q) ||
          inq.email.toLowerCase().includes(q) ||
          (inq.projectName || "").toLowerCase().includes(q);
        if (!matches) return false;
      }
      if (dateFilter !== "all") {
        const createdMs = new Date(inq.createdAt).getTime();
        const diffDays = (now - createdMs) / (1000 * 60 * 60 * 24);
        if (dateFilter === "today" && diffDays > 1) return false;
        if (dateFilter === "7d" && diffDays > 7) return false;
        if (dateFilter === "30d" && diffDays > 30) return false;
      }
      return true;
    });
  }, [inquiries, search, statusFilter, dateFilter]);

  const selected = inquiries.find((i) => i.id === selectedId) ?? null;

  const selectInquiry = async (inq: InquiryRecord) => {
    setSelectedId(inq.id);
    setNotesDraft(inq.adminNotes || "");
    if (!inq.isRead) {
      try {
        await updateInquiryAdmin(inq.id, { isRead: true });
        setInquiries((prev) =>
          prev.map((item) => (item.id === inq.id ? { ...item, isRead: true } : item))
        );
      } catch {
        // non-blocking
      }
    }
  };

  const handleStatusChange = async (inq: InquiryRecord, nextStatus: InquiryStatus) => {
    try {
      await updateInquiryAdmin(inq.id, { status: nextStatus }, inq.fullName);
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === inq.id
            ? { ...item, status: nextStatus, updatedAt: new Date().toISOString() }
            : item
        )
      );
      setToast({ type: "success", message: `Status updated to ${nextStatus}.` });
    } catch {
      setToast({ type: "error", message: "Could not update inquiry status." });
    }
  };

  const handleToggleRead = async (inq: InquiryRecord) => {
    const nextRead = !inq.isRead;
    try {
      await updateInquiryAdmin(inq.id, { isRead: nextRead });
      setInquiries((prev) =>
        prev.map((item) => (item.id === inq.id ? { ...item, isRead: nextRead } : item))
      );
    } catch {
      setToast({ type: "error", message: "Could not update read state." });
    }
  };

  const handleSaveNotes = async () => {
    if (!selected) return;
    setSavingNotes(true);
    try {
      await updateInquiryAdmin(selected.id, { adminNotes: notesDraft });
      setInquiries((prev) =>
        prev.map((item) =>
          item.id === selected.id
            ? { ...item, adminNotes: notesDraft, updatedAt: new Date().toISOString() }
            : item
        )
      );
      setToast({ type: "success", message: "Admin notes saved." });
    } catch {
      setToast({ type: "error", message: "Failed to save admin notes." });
    } finally {
      setSavingNotes(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteInquiryAdmin(deleteTarget.id, deleteTarget.fullName);
      setInquiries((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      if (selectedId === deleteTarget.id) setSelectedId(null);
      setToast({ type: "success", message: "Inquiry deleted." });
    } catch {
      setToast({ type: "error", message: "Failed to delete inquiry." });
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const cleanPhone = (phone?: string) => (phone || "").replace(/[^\d+]/g, "");

  return (
    <AdminLayout
      title="Client Inquiries"
      subtitle="Review, respond to, and track incoming project inquiries"
    >
      <SEO title="Admin Inquiries" description="Manage client inquiries" path="/admin/inquiries" />

      {loading ? (
        <LoadingState label="Loading inquiries..." />
      ) : error ? (
        <ErrorState title="Could not load inquiries" description={error} onRetry={loadInquiries} />
      ) : (
        <div className="space-y-6">
          {/* Filters */}
          <div className="rounded-xl border theme-border theme-surface p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search
                size={16}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 theme-text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by client name, email, or project..."
                className="w-full rounded-lg border theme-border theme-bg pl-10 pr-4 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
              />
            </div>

            <select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as "All" | InquiryStatus)}
              className="rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by date"
              value={dateFilter}
              onChange={(e) =>
                setDateFilter(e.target.value as "all" | "today" | "7d" | "30d")
              }
              className="rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="7d">Last 7 Days</option>
              <option value="30d">Last 30 Days</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <EmptyState
              title="No inquiries match your filters"
              description="Try clearing your search or filter selections, or wait for new client submissions."
              actionLabel="Reset filters"
              onReset={() => {
                setSearch("");
                setStatusFilter("All");
                setDateFilter("all");
              }}
            />
          ) : (
            <div className="grid lg:grid-cols-12 gap-6 items-start">
              {/* Inquiry List */}
              <div className="lg:col-span-5 rounded-xl border theme-border theme-surface overflow-hidden">
                <div className="px-4 py-3 border-b theme-border text-xs font-bold uppercase tracking-wider theme-text-muted">
                  {filtered.length} {filtered.length === 1 ? "Inquiry" : "Inquiries"}
                </div>
                <ul className="divide-y theme-border max-h-[640px] overflow-y-auto">
                  {filtered.map((inq) => {
                    const active = inq.id === selected?.id;
                    return (
                      <li key={inq.id}>
                        <button
                          type="button"
                          onClick={() => selectInquiry(inq)}
                          className={`w-full text-left p-4 transition-colors ${
                            active
                              ? "bg-[#B8E3E9]/30 dark:bg-[#4F7C82]/25"
                              : "hover:bg-[#B8E3E9]/10"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {!inq.isRead && (
                                <span
                                  title="Unread"
                                  className="w-2 h-2 rounded-full bg-[#4F7C82] shrink-0"
                                />
                              )}
                              <p className="text-sm font-bold theme-text truncate">
                                {inq.fullName}
                              </p>
                            </div>
                            <span className="rounded-md bg-[#0B2E33] px-2 py-0.5 text-[11px] font-semibold text-[#B8E3E9] shrink-0">
                              {inq.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs theme-text-muted truncate">
                            {inq.email}
                          </p>
                          <div className="mt-2 flex items-center justify-between text-[11px] theme-text-muted">
                            <span className="truncate">
                              {inq.projectName || "General Project"}
                            </span>
                            <span>{formatDate(inq.createdAt)}</span>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              {/* Inquiry Detail */}
              <div className="lg:col-span-7">
                {selected ? (
                  <div className="rounded-xl border theme-border theme-surface p-6 space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b theme-border pb-5">
                      <div>
                        <h2 className="text-xl font-bold theme-text">
                          {selected.fullName}
                        </h2>
                        <p className="text-sm theme-text-muted">{selected.email}</p>
                        <p className="mt-1 text-xs theme-text-muted">
                          Submitted: {formatDate(selected.createdAt)} · Updated:{" "}
                          {formatDate(selected.updatedAt)}
                        </p>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleRead(selected)}
                          className="inline-flex items-center gap-1.5 rounded-lg border theme-border px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
                        >
                          <Eye size={14} aria-hidden="true" />
                          {selected.isRead ? "Mark Unread" : "Mark Read"}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(selected)}
                          aria-label="Delete inquiry"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40"
                        >
                          <Trash2 size={14} aria-hidden="true" />
                          Delete
                        </button>
                      </div>
                    </div>

                    {/* Quick Client Actions */}
                    <div className="flex flex-wrap gap-2.5">
                      <a
                        href={`mailto:${selected.email}?subject=${encodeURIComponent(
                          `Re: ${selected.projectName || "Your Sofotonic Project Inquiry"}`
                        )}`}
                        className="inline-flex items-center gap-1.5 rounded-lg theme-btn-primary px-3.5 py-2 text-xs font-semibold transition-colors"
                      >
                        <Mail size={14} aria-hidden="true" />
                        Email Client
                      </a>
                      {selected.phone && (
                        <>
                          <a
                            href={`tel:${cleanPhone(selected.phone)}`}
                            className="inline-flex items-center gap-1.5 rounded-lg border theme-border theme-bg px-3.5 py-2 text-xs font-semibold theme-text hover:border-[#4F7C82]"
                          >
                            <Phone size={14} aria-hidden="true" />
                            Call Client
                          </a>
                          <a
                            href={`https://wa.me/${cleanPhone(selected.phone).replace(/^\+/, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#4F7C82] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#0B2E33] transition-colors"
                          >
                            <MessageCircle size={14} aria-hidden="true" />
                            WhatsApp Client
                          </a>
                        </>
                      )}
                    </div>

                    {/* Metadata */}
                    <div className="grid sm:grid-cols-3 gap-4 rounded-lg border theme-border theme-bg p-4 text-sm">
                      <div>
                        <span className="text-xs theme-text-muted block">Phone</span>
                        <span className="font-semibold theme-text">
                          {selected.phone || "Not provided"}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs theme-text-muted block">Project Name</span>
                        <span className="font-semibold theme-text">
                          {selected.projectName || "Not specified"}
                        </span>
                      </div>
                      <div>
                        <span className="text-xs theme-text-muted block">Budget</span>
                        <span className="font-semibold theme-text">
                          {selected.budget || "Not specified"}
                        </span>
                      </div>
                    </div>

                    {/* Details */}
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider theme-text-muted mb-2">
                        Project Details
                      </h3>
                      <div className="rounded-lg border theme-border theme-bg p-4 text-sm theme-text-secondary whitespace-pre-wrap leading-relaxed">
                        {selected.details}
                      </div>
                    </div>

                    {/* Status Update */}
                    <div>
                      <label
                        htmlFor="inquiry-status"
                        className="block text-xs font-bold uppercase tracking-wider theme-text-muted mb-2"
                      >
                        Inquiry Status
                      </label>
                      <select
                        id="inquiry-status"
                        value={selected.status}
                        onChange={(e) =>
                          handleStatusChange(selected, e.target.value as InquiryStatus)
                        }
                        className="w-full sm:w-64 rounded-lg border theme-border theme-bg px-3.5 py-2 text-sm font-semibold theme-text focus:border-[#4F7C82] focus:outline-none"
                      >
                        {STATUS_OPTIONS.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Admin Notes */}
                    <div>
                      <label
                        htmlFor="admin-notes"
                        className="block text-xs font-bold uppercase tracking-wider theme-text-muted mb-2"
                      >
                        Private Admin Notes
                      </label>
                      <textarea
                        id="admin-notes"
                        rows={3}
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add internal notes, call outcomes, or next steps..."
                        className="w-full rounded-lg border theme-border theme-bg px-3.5 py-2.5 text-sm theme-text focus:border-[#4F7C82] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={savingNotes}
                        onClick={handleSaveNotes}
                        className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg theme-btn-primary px-4 py-2 text-xs font-semibold disabled:opacity-60"
                      >
                        <Check size={14} aria-hidden="true" />
                        {savingNotes ? "Saving..." : "Save Notes"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <EmptyState
                    title="Select an inquiry"
                    description="Choose a client inquiry from the list to review details and update its status."
                  />
                )}
              </div>
            </div>
          )}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        title="Delete Client Inquiry"
        message={`Are you sure you want to permanently delete the inquiry from ${deleteTarget?.fullName}?`}
        loading={deleting}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastBanner toast={toast} onClose={() => setToast(null)} />
    </AdminLayout>
  );
}
