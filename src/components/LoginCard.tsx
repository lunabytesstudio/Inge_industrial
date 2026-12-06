"use client";
import { useState, type FormEvent } from "react";
import { LockKeyhole, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
export function LoginCard() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (username.trim() && password.trim()) router.push("/dashboard");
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
          />
        </label>
        <button type="submit">Iniciar Sesión</button>
      </form>
    </section>
  );
}
