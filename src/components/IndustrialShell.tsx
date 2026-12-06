"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  AirVent,
  Bell,
  ChevronDown,
  Menu,
  X,
  UserCircle2,
} from "lucide-react";
export function IndustrialShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="app-shell">
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <Link
          href="/dashboard"
          className="brand-dash"
          onClick={() => setOpen(false)}
        >
          <span className="brand-mark">⚙</span>
          <span>
            INGE INDUSTRIAL<small>INGENIERÍA Y MANTENIMIENTO</small>
          </span>
        </Link>
        <nav className="sidebar-nav">
          <Link
            onClick={() => setOpen(false)}
            href="/dashboard"
            className={path === "/dashboard" ? "selected" : ""}
          >
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link
            onClick={() => setOpen(false)}
            href="/equipos"
            className={path.startsWith("/equipos") ? "selected" : ""}
          >
            <AirVent size={16} /> Equipos
          </Link>
        </nav>
        <div className="sidebar-foot">
          Ingeniería
          <br />
          <span>a tu alcance</span>
        </div>
      </aside>
      <div className="shell-main">
        <header className="app-topbar">
          <button
            className="sidebar-trigger"
            onClick={() => setOpen(!open)}
            aria-label="Menú"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="topbar-actions">
            <Bell size={17} />
            <UserCircle2 size={21} />
            <span>IECA</span>
            <ChevronDown size={14} />
          </div>
        </header>
        {children}
      </div>
      {open && (
        <button
          className="sidebar-backdrop"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú"
        />
      )}
    </div>
  );
}
