"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  AirVent,
  Bell,
  ChevronDown,
  Menu,
  X,
  UserCircle2,
  LogOut,
  IdCard,
  Mail,
  UserRound,
} from "lucide-react";
import { clearDemoUser, getDemoUser, type DemoUser } from "@/lib/demo-session";

export function IndustrialShell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [user, setUser] = useState<DemoUser | null>(null);
  const [sessionChecked, setSessionChecked] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const profileTriggerRef = useRef<HTMLButtonElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const currentUser = getDemoUser();
    if (!currentUser) router.replace("/");
    else setUser(currentUser);
    setSessionChecked(true);
  }, [router]);

  useEffect(() => {
    setProfileOpen(false);
    setProfileModalOpen(false);
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!profileOpen) return;
    function closeOutside(event: PointerEvent) {
      if (!profileMenuRef.current?.contains(event.target as Node))
        setProfileOpen(false);
    }
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [profileOpen]);

  useEffect(() => {
    if (!profileModalOpen) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : profileTriggerRef.current;
    modalCloseRef.current?.focus();
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setProfileModalOpen(false);
      if (event.key === "Tab") {
        // Solo hay un control enfocable en el modal (Cerrar).
        event.preventDefault();
        modalCloseRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [profileModalOpen]);

  function logout() {
    clearDemoUser();
    setUser(null);
    setProfileOpen(false);
    setProfileModalOpen(false);
    router.replace("/");
  }

  if (!sessionChecked || !user) return null;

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
            href="/dashboard"
            onClick={() => setOpen(false)}
            className={path === "/dashboard" ? "selected" : ""}
          >
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link
            href="/equipos"
            onClick={() => setOpen(false)}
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
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menú"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="topbar-actions">
            <Bell size={17} aria-label="Notificaciones" />
            <div className="profile-menu" ref={profileMenuRef}>
              <button
                ref={profileTriggerRef}
                className="profile-trigger"
                type="button"
                onClick={() => setProfileOpen((v) => !v)}
                aria-expanded={profileOpen}
                aria-controls="profile-dropdown"
                aria-haspopup="menu"
              >
                <UserCircle2 size={21} />
                <span className="profile-name">{user.username}</span>
                <ChevronDown size={14} />
              </button>
              {profileOpen && (
                <div
                  id="profile-dropdown"
                  className="profile-dropdown"
                  role="menu"
                  aria-label="Opciones de usuario"
                >
                  <button
                    className="profile-option"
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setProfileOpen(false);
                      setProfileModalOpen(true);
                    }}
                  >
                    <UserRound size={16} /> Mi perfil
                  </button>
                  <button
                    className="profile-option"
                    type="button"
                    role="menuitem"
                    onClick={logout}
                  >
                    <LogOut size={16} /> Cerrar sesión
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
        {children}
      </div>

      {open && (
        <button
          className="sidebar-backdrop"
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Cerrar menú"
        />
      )}

      {profileModalOpen && (
        <div
          className="profile-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget)
              setProfileModalOpen(false);
          }}
        >
          <section
            className="profile-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="profile-modal-title"
            aria-describedby="profile-modal-description"
          >
            <div className="profile-modal__heading">
              <div className="profile-modal__title">
                <UserCircle2 size={25} aria-hidden="true" />
                <div>
                  <h2 id="profile-modal-title">Mi perfil</h2>
                  <p id="profile-modal-description">
                    Información básica del usuario
                  </p>
                </div>
              </div>
              <button
                ref={modalCloseRef}
                type="button"
                className="profile-modal__close"
                onClick={() => setProfileModalOpen(false)}
                aria-label="Cerrar perfil"
              >
                <X size={20} />
              </button>
            </div>
            <div className="profile-modal__fields">
              <div className="profile-modal__field">
                <UserRound size={17} aria-hidden="true" />
                <div>
                  <span>Nombre</span>
                  <strong>{user.name ?? "No disponible"}</strong>
                </div>
              </div>
              <div className="profile-modal__field">
                <IdCard size={17} aria-hidden="true" />
                <div>
                  <span>Identificador</span>
                  <strong>{user.identifier ?? "No disponible"}</strong>
                </div>
              </div>
              <div className="profile-modal__field">
                <Mail size={17} aria-hidden="true" />
                <div>
                  <span>Correo electrónico</span>
                  <strong>{user.email ?? "No disponible"}</strong>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
