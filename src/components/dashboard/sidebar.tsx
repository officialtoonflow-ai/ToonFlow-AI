"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BackgroundsIcon,
  BillingIcon,
  CharactersIcon,
  CloseIcon,
  CreateIcon,
  DashboardIcon,
  ProjectsIcon,
  SettingsIcon,
} from "./icons";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: DashboardIcon },
  { href: "/dashboard/create", label: "Create Cartoon", icon: CreateIcon },
  { href: "/dashboard/projects", label: "My Projects", icon: ProjectsIcon },
  { href: "/dashboard/characters", label: "Characters", icon: CharactersIcon },
  { href: "/dashboard/backgrounds", label: "Backgrounds", icon: BackgroundsIcon },
  { href: "/dashboard/billing", label: "Billing", icon: BillingIcon },
  { href: "/dashboard/settings", label: "Settings", icon: SettingsIcon },
];

interface SidebarProps {
  mobileOpen: boolean;
  onMobileClose: () => void;
  collapsed: boolean;
}

export function Sidebar({ mobileOpen, onMobileClose, collapsed }: SidebarProps) {
  const pathname = usePathname();

  const content = (
    <>
      <div className={`flex items-center gap-3 px-4 py-6 ${collapsed ? "justify-center" : ""}`}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary">
          <span className="text-sm font-bold text-white">TF</span>
        </div>
        {!collapsed && (
          <div>
            <p className="text-sm font-semibold text-white">ToonFlow AI</p>
            <p className="text-xs text-white/50">Creator Studio</p>
          </div>
        )}
        {mobileOpen && (
          <button
            type="button"
            onClick={onMobileClose}
            className="ml-auto rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white lg:hidden"
            aria-label="Close menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

          return (
            <Link
              key={href}
              href={href}
              onClick={onMobileClose}
              title={collapsed ? label : undefined}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                collapsed ? "justify-center" : ""
              } ${
                isActive
                  ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                  : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`h-5 w-5 shrink-0 ${isActive ? "text-primary" : "text-white/50 group-hover:text-white/80"}`} />
              {!collapsed && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>

      {!collapsed && (
        <div className="mx-3 mb-4 rounded-2xl border border-white/10 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 p-4">
          <p className="text-xs font-medium text-white/80">Upgrade to Studio</p>
          <p className="mt-1 text-xs text-white/50">Unlock 4K export and team workspace.</p>
          <Link
            href="/dashboard/billing"
            onClick={onMobileClose}
            className="mt-3 inline-flex rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-primary/90"
          >
            View Plans
          </Link>
        </div>
      )}
    </>
  );

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={onMobileClose}
          aria-label="Close sidebar overlay"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex flex-col border-r border-white/10 bg-[#0b1120] transition-all duration-300 lg:static lg:translate-x-0 ${
          collapsed ? "w-[72px]" : "w-64"
        } ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {content}
      </aside>
    </>
  );
}
