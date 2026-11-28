import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  ArrowRight,
  Briefcase,
  FolderKanban,
  MessageSquare,
  PanelBottom,
  Plus,
  RefreshCw,
} from "lucide-react";
import AdminLayout from "../../components/admin/AdminLayout";
import SEO from "../../components/SEO";
import { ErrorState, LoadingState } from "../../components/LoadingState";
import {
  ensureInitialDataSeeded,
  fetchAdminActivity,
  fetchAllInquiriesAdmin,
  fetchAllProjectsAdmin,
  fetchAllServicesAdmin,
} from "../../lib/cmsService";
import type {
  AdminActivityRecord,
  InquiryRecord,
  ProjectRecord,
  ServiceRecord,
} from "../../types/cms";

export default function AdminDashboard() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [services, setServices] = useState<ServiceRecord[]>([]);
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [activity, setActivity] = useState<AdminActivityRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = async () => {
    setLoading(true);
    setError("");
    try {
      await ensureInitialDataSeeded();
      const [projList, srvList, inqList, actList] = await Promise.all([
        fetchAllProjectsAdmin(),
        fetchAllServicesAdmin(),
        fetchAllInquiriesAdmin(),
        fetchAdminActivity(10),
      ]);
      setProjects(projList);
      setServices(srvList);
      setInquiries(inqList);
      setActivity(actList);
    } catch {
      setError("Could not load dashboard data from Firestore. Check your connection and Firestore rules.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const stats = [
    { label: "Total Projects", value: projects.length },
    { label: "Active Projects", value: projects.filter((p) => p.published).length },
    { label: "Total Services", value: services.length },
    { label: "Published Services", value: services.filter((s) => s.published).length },
    { label: "Total Inquiries", value: inquiries.length },
    { label: "New Inquiries", value: inquiries.filter((i) => i.status === "New").length },
    {
      label: "In Progress Inquiries",
      value: inquiries.filter((i) => i.status === "In Progress").length,
    },
    {
      label: "Completed Inquiries",
      value: inquiries.filter((i) => i.status === "Completed").length,
    },
  ];

  return (
    <AdminLayout
      title="Dashboard Overview"
      subtitle="Live studio statistics and recent activity from Firestore"
      actions={
        <button
          type="button"
          onClick={loadDashboard}
          className="inline-flex items-center gap-1.5 rounded-lg border theme-border theme-bg px-3 py-1.5 text-xs font-semibold theme-text hover:border-[#4F7C82]"
        >
          <RefreshCw size={14} aria-hidden="true" />
          Refresh
        </button>
      }
    >
      <SEO title="Admin Dashboard" description="Sofotonic Admin Dashboard" path="/admin" />

      {loading ? (
        <LoadingState label="Loading dashboard metrics..." />
      ) : error ? (
        <ErrorState title="Dashboard Load Error" description={error} onRetry={loadDashboard} />
      ) : (
        <div className="space-y-8">
          {/* Stats Grid */}
          <section aria-label="Studio statistics" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border theme-border theme-surface p-5"
              >
                <p className="text-xs font-semibold uppercase tracking-wider theme-text-muted">
                  {stat.label}
                </p>
                <p className="mt-2 text-3xl font-extrabold theme-text">{stat.value}</p>
              </div>
            ))}
          </section>

          {/* Quick Actions */}
          <section className="rounded-xl border theme-border theme-surface p-5">
            <h2 className="text-sm font-bold uppercase tracking-wider theme-text-muted mb-4">
              Quick Actions
            </h2>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admin/projects/new"
                className="inline-flex items-center gap-2 rounded-lg theme-btn-primary px-4 py-2.5 text-sm font-semibold transition-colors"
              >
                <Plus size={16} aria-hidden="true" />
                Add Project
              </Link>
              <Link
                to="/admin/services/new"
                className="inline-flex items-center gap-2 rounded-lg border theme-border theme-bg px-4 py-2.5 text-sm font-semibold theme-text hover:border-[#4F7C82]"
              >
                <Briefcase size={16} aria-hidden="true" />
                Add Service
              </Link>
              <Link
                to="/admin/inquiries"
                className="inline-flex items-center gap-2 rounded-lg border theme-border theme-bg px-4 py-2.5 text-sm font-semibold theme-text hover:border-[#4F7C82]"
              >
                <MessageSquare size={16} aria-hidden="true" />
                Review Inquiries
              </Link>
              <Link
                to="/admin/footer"
                className="inline-flex items-center gap-2 rounded-lg border theme-border theme-bg px-4 py-2.5 text-sm font-semibold theme-text hover:border-[#4F7C82]"
              >
                <PanelBottom size={16} aria-hidden="true" />
                Edit Footer
              </Link>
            </div>
          </section>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Inquiries */}
            <section className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold theme-text">Recent Inquiries</h2>
                <Link
                  to="/admin/inquiries"
                  className="text-xs font-semibold theme-text-muted hover:theme-text inline-flex items-center gap-1"
                >
                  View all <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
              {inquiries.length === 0 ? (
                <p className="text-sm theme-text-muted">No client inquiries yet.</p>
              ) : (
                <ul className="space-y-3">
                  {inquiries.slice(0, 5).map((inq) => (
                    <li
                      key={inq.id}
                      className="rounded-lg border theme-border theme-bg p-3 flex items-start justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold theme-text truncate">
                          {inq.fullName}
                        </p>
                        <p className="text-xs theme-text-muted truncate">{inq.email}</p>
                      </div>
                      <span className="rounded-md bg-[#B8E3E9]/40 dark:bg-[#4F7C82]/30 px-2 py-0.5 text-[11px] font-semibold theme-text shrink-0">
                        {inq.status}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Recent Projects */}
            <section className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-base font-bold theme-text">Projects</h2>
                <Link
                  to="/admin/projects"
                  className="text-xs font-semibold theme-text-muted hover:theme-text inline-flex items-center gap-1"
                >
                  Manage <ArrowRight size={13} aria-hidden="true" />
                </Link>
              </div>
              <ul className="space-y-3">
                {projects.slice(0, 5).map((proj) => (
                  <li key={proj.id}>
                    <Link
                      to={`/admin/projects/edit/${proj.id}`}
                      className="rounded-lg border theme-border theme-bg p-3 flex items-center justify-between gap-2 hover:border-[#4F7C82] transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FolderKanban size={16} className="theme-text-muted shrink-0" aria-hidden="true" />
                        <span className="text-sm font-semibold theme-text truncate">
                          {proj.name}
                        </span>
                      </div>
                      <span className="text-[11px] font-medium theme-text-muted shrink-0">
                        {proj.published ? "Published" : "Draft"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {/* Recent Activity */}
            <section className="rounded-xl border theme-border theme-surface p-6">
              <div className="flex items-center gap-2 mb-4">
                <Activity size={17} className="theme-text-muted" aria-hidden="true" />
                <h2 className="text-base font-bold theme-text">Recent Activity</h2>
              </div>
              {activity.length === 0 ? (
                <p className="text-sm theme-text-muted">No recorded activity yet.</p>
              ) : (
                <ul className="space-y-3">
                  {activity.slice(0, 6).map((item) => (
                    <li
                      key={item.id}
                      className="text-xs border-b theme-border pb-2.5 last:border-0 last:pb-0"
                    >
                      <p className="font-semibold theme-text">{item.action}</p>
                      <p className="theme-text-muted mt-0.5">{item.target}</p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
