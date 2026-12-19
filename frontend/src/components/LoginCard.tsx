"use client";

import { useActionState } from "react";
import { LockKeyhole, UserRound } from "lucide-react";

import { login } from "@/lib/session";

export function LoginCard() {
  const [error, action, pending] = useActionState(login, "");

  return (
    <section className="login-card">
      <UserRound className="login-avatar" size={28} strokeWidth={1.7} />
      <h2>Iniciar Sesión</h2>
      <p>Accede a tu cuenta</p>
      <form action={action}>
        <label className="login-field">
          <UserRound size={16} />
          <input
            required
            name="username" maxLength={20}
            placeholder="Usuario"
            autoComplete="username"
            aria-label="Usuario"
          />
        </label>
        <label className="login-field">
          <LockKeyhole size={16} />
          <input
            required
            type="password"
            name="password" maxLength={1024}
            placeholder="Contraseña"
            autoComplete="current-password"
            aria-label="Contraseña"
          />
        </label>
        {error && <p role="alert">{error}</p>}
        <button type="submit" disabled={pending}>{pending ? "Ingresando…" : "Iniciar Sesión"}</button>
      </form>
    </section>
  );
}
