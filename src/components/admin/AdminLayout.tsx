import { useState, type ReactNode } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Briefcase,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Moon,
  PanelBottom,
  Sun,
  X,
} from "lucide-react";
import { useAuth } from "../../context/authContextDef";
import { useTheme } from "../../context/useTheme";

const ADMIN_NAV = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, exact: true },
  { label: "Inquiries", path: "/admin/inquiries", icon: MessageSquare },
  { label: "Projects", path: "/admin/projects", icon: FolderKanban },
  { label: "Services", path: "/admin/services", icon: Briefcase },
  { label: "Footer", path: "/admin/footer", icon: PanelBottom },
];

export default function AdminLayout({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return pathname === path;
    return pathname === path || pathname.startsWith(`${path}/`);
  };

  const handleLogout = async () => {
    await logout();
    navigate("/admin/login", { replace: true });
  };

  const SidebarContent = (
    <div className="flex flex-col h-full justify-between bg-[#0B2E33] dark:bg-[#06181B] text-white border-r border-[#4F7C82]/30">
      <div>
        <div className="px-5 py-4 border-b border-[#4F7C82]/30 flex items-center justify-between">
          <Link to="/admin" className="flex items-center gap-2.5">
            <img src="/logo.png" alt="Sofotonic" className="w-8 h-8 object-contain" />
            <div>
              <span className="text-base font-bold tracking-tight block leading-none">
                Sofotonic
              </span>
              <span className="text-[11px] text-[#B8E3E9] font-medium">
                Admin Console
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden p-1.5 rounded-lg text-[#B8E3E9] hover:bg-white/10"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Admin navigation" className="p-3 space-y-1">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, item.exact);
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#4F7C82]/35 text-[#B8E3E9]"
                    : "text-[#E6F4F6]/80 hover:bg-white/5 hover:text-white"
                }`}
              >
                <Icon size={18} aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3 border-t border-[#4F7C82]/30 space-y-2">
        <Link
          to="/"
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs font-medium text-[#B8E3E9] hover:bg-white/5 transition-colors"
        >
          <span>View Public Website</span>
          <ExternalLink size={14} aria-hidden="true" />
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium text-[#E6F4F6]/85 hover:bg-red-500/20 hover:text-red-200 transition-colors"
        >
          <LogOut size={17} aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen theme-bg theme-text flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {SidebarContent}
      </aside>

      {/* Mobile Sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-[#041214]/70"
          />
          <aside className="relative z-10 w-64 max-w-[80vw] h-full">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Navbar */}
        <header className="sticky top-0 z-30 border-b theme-border theme-surface/95 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-2 rounded-lg border theme-border theme-text hover:border-[#4F7C82]"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-bold theme-text truncate">
                {title}
              </h1>
              {subtitle && (
                <p className="text-xs theme-text-muted truncate">{subtitle}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {actions}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
              }
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border theme-border theme-bg theme-text hover:border-[#4F7C82] transition-colors"
            >
              {theme === "dark" ? (
                <Sun size={17} aria-hidden="true" />
              ) : (
                <Moon size={17} aria-hidden="true" />
              )}
            </button>
            <span className="hidden sm:inline-block rounded-lg border theme-border theme-bg px-3 py-1.5 text-xs font-medium theme-text-muted max-w-[180px] truncate">
              {user?.email}
            </span>
          </div>
        </header>

        {/* Page Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
