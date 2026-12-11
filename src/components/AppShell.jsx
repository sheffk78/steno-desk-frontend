import { Link, NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import Logo from "@/components/Logo";
import TrialBanner from "@/components/TrialBanner";
import {
  LayoutDashboard,
  Inbox,
  Briefcase,
  FileText,
  Users,
  Receipt,
  BarChart3,
  Settings,
  LogOut,
  UserCheck,
  FileStack,
  Repeat,
  ShieldCheck,
  LifeBuoy,
} from "lucide-react";

const SUPPORT_EMAIL = "support@stenodesk.co";

const baseNav = [
  { to: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard, testid: "nav-dashboard" },
  { to: "/app/inbox", label: "Inbox", icon: Inbox, testid: "nav-inbox" },
  { to: "/app/jobs", label: "Jobs", icon: Briefcase, testid: "nav-jobs" },
  { to: "/app/invoices", label: "Invoices", icon: FileText, testid: "nav-invoices" },
  { to: "/app/templates", label: "Templates", icon: FileStack, testid: "nav-templates" },
  { to: "/app/recurring", label: "Recurring", icon: Repeat, testid: "nav-recurring" },
  { to: "/app/clients", label: "Clients", icon: Users, testid: "nav-clients" },
  { to: "/app/scopists", label: "Scopists", icon: UserCheck, testid: "nav-scopists" },
  { to: "/app/expenses", label: "Expenses", icon: Receipt, testid: "nav-expenses" },
  { to: "/app/reports", label: "Reports", icon: BarChart3, testid: "nav-reports" },
  { to: "/app/settings", label: "Settings", icon: Settings, testid: "nav-settings" },
];
const adminNavItem = {
  to: "/app/admin/users", label: "Admin", icon: ShieldCheck, testid: "nav-admin",
};

export default function AppShell({ title, actions, children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Close the drawer whenever the route changes (incl. back/forward nav).
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [navigate]); // eslint-disable-line react-hooks/exhaustive-deps

  const navItems = user?.is_admin ? [...baseNav, adminNavItem] : baseNav;

  const onLogout = async () => {
    await logout();
    navigate("/login");
  };

  const trialDaysLeft = (() => {
    if (!user?.trial_ends_at) return null;
    const ms = new Date(user.trial_ends_at) - new Date();
    return Math.max(0, Math.ceil(ms / (1000 * 60 * 60 * 24)));
  })();

  const navRenderer = (onNav) =>
    navItems.map((item) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/app/dashboard"}
          data-testid={item.testid}
          onClick={onNav}
          className={({ isActive }) =>
            `flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors ${
              isActive
                ? "bg-stone-100 text-slate-900 font-medium"
                : "text-stone-600 hover:bg-stone-50 hover:text-slate-900"
            }`
          }
        >
          <Icon className="h-4 w-4" strokeWidth={1.7} />
          {item.label}
        </NavLink>
      );
    });

  return (
    <div className="min-h-screen flex">
      {/* Mobile drawer — hamburger in the header, < md only */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 md:hidden ${mobileDrawerOpen ? "" : "hidden"}`}
        data-testid="mobile-drawer-overlay"
        onClick={() => setMobileDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-white border-r border-stone-200 flex flex-col transition-transform duration-200 md:hidden ${
          mobileDrawerOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        data-testid="app-sidebar-mobile"
      >
        <div className="px-5 py-5 border-b border-stone-200 flex items-center justify-between">
          <Link to="/app/dashboard" className="block">
            <Logo className="h-7" />
          </Link>
          <button
            onClick={() => setMobileDrawerOpen(false)}
            className="p-1.5 text-stone-500 hover:text-slate-900 rounded-md"
            aria-label="Close menu"
            data-testid="mobile-drawer-close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5 overflow-y-auto">{navRenderer(() => setMobileDrawerOpen(false))}</nav>
        <div className="p-4 border-t border-stone-200 text-xs text-stone-500">
          <div className="font-medium text-stone-800 truncate" data-testid="sidebar-user-name-mobile">
            {user?.name || user?.email}
          </div>
          <div className="truncate">{user?.email}</div>
          {trialDaysLeft !== null && trialDaysLeft >= 0 && (
            <div
              className="mt-2 inline-block bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded text-[11px]"
              data-testid="trial-badge-mobile"
            >
              {trialDaysLeft} days left in trial
            </div>
          )}
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Steno%20Desk%20support`}
            data-testid="contact-support-link-mobile"
            className="mt-2 w-full flex items-center gap-2 px-2 py-1.5 rounded text-stone-600 hover:bg-stone-100 hover:text-slate-900 transition-colors text-[13px]"
          >
            <LifeBuoy className="h-3.5 w-3.5" /> Contact support
          </a>
          <button
            onClick={onLogout}
            data-testid="logout-button-mobile"
            className="mt-1 w-full flex items-center gap-2 px-2 py-1.5 rounded text-stone-600 hover:bg-stone-100 hover:text-slate-900 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* Desktop sidebar — md and up */}
      <aside
        className="hidden md:flex w-60 shrink-0 border-r border-stone-200 bg-white flex-col"
        data-testid="app-sidebar"
      >
        <div className="px-5 py-5 border-b border-stone-200">
          <Link to="/app/dashboard" className="block">
            <Logo className="h-7" />
          </Link>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-0.5">{navRenderer()}</nav>
        <div className="p-4 border-t border-stone-200 text-xs text-stone-500">
          <div className="font-medium text-stone-800 truncate" data-testid="sidebar-user-name">
            {user?.name || user?.email}
          </div>
          <div className="truncate">{user?.email}</div>
          {trialDaysLeft !== null && trialDaysLeft >= 0 && (
            <div
              className="mt-2 inline-block bg-amber-50 text-amber-900 border border-amber-200 px-2 py-0.5 rounded text-[11px]"
              data-testid="trial-badge"
            >
              {trialDaysLeft} days left in trial
            </div>
          )}
          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Steno%20Desk%20support`}
            data-testid="contact-support-link"
            className="mt-2 w-full flex items-center gap-2 px-2 py-1.5 rounded text-stone-600 hover:bg-stone-100 hover:text-slate-900 transition-colors text-[13px]"
          >
            <LifeBuoy className="h-3.5 w-3.5" /> Contact support
          </a>
          <button
            onClick={onLogout}
            data-testid="logout-button"
            className="mt-1 w-full hidden md:flex items-center gap-2 px-2 py-1.5 rounded text-stone-600 hover:bg-stone-100 hover:text-slate-900 transition-colors"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 min-w-0">
        <TrialBanner />
        <header className="bg-white border-b border-stone-200 px-4 md:px-6 py-4 flex items-center gap-3">
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="p-2 text-stone-600 hover:text-slate-900 hover:bg-stone-100 rounded-md md:hidden"
            aria-label="Open navigation menu"
            data-testid="mobile-menu-button"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h1
            className="font-serif text-2xl text-slate-900 tracking-tight min-w-0 truncate"
            data-testid="page-title"
          >
            {title}
          </h1>
          <div className="flex items-center gap-2 ml-auto">{actions}</div>
        </header>
        <div className="p-4 md:p-6">{children}</div>
      </main>
    </div>
  );
}
