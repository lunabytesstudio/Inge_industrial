"use client";

import { useState, type FormEvent } from "react";
import { LockKeyhole, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { saveDemoUser } from "@/lib/demo-session";

export function LoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const name = username.trim();
    if (!name || !password.trim()) return;

    // Solo demostración de frontend: NO autentica contra el backend.
    // Nunca guardamos la contraseña en el almacenamiento del navegador.
    saveDemoUser(name);
    setPassword("");
    router.replace("/dashboard");
  }

  return (
    <section className="login-card">
      <UserRound className="login-avatar" size={28} strokeWidth={1.7} />
      <h2>Iniciar Sesión</h2>
      <p>Accede a tu cuenta</p>
      <form onSubmit={submit}>
        <label className="login-field">
          <UserRound size={16} />
          <input
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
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
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Contraseña"
            autoComplete="current-password"
            aria-label="Contraseña"
          />
        </label>
        <button type="submit">Iniciar Sesión</button>
      </form>
    </section>
  );
}
