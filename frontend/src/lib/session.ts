"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const api = process.env.BACKEND_URL ?? "http://127.0.0.1:3005";
const cookie = "inge_session";
const unavailable = "No se pudo conectar con el servicio. Inténtalo de nuevo.";

export async function login(_previous: string, data: FormData) {
  const identificador = String(data.get("username") ?? "").trim();
  const contrasena = String(data.get("password") ?? "");
  if (!identificador || !contrasena.trim()) return "Ingresa usuario y contraseña.";

  try {
    const response = await fetch(api + "/api/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ identificador, contrasena }),
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });
    if (response.status === 429) return "Demasiados intentos. Espera un minuto.";
    if ([400, 401, 403].includes(response.status)) return "Usuario o contraseña incorrectos.";
    if (!response.ok) return unavailable;
    const { access_token, expires_in } = await response.json();
    if (!access_token || !Number.isInteger(expires_in)) return unavailable;
    (await cookies()).set(cookie, access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: expires_in,
    });
  } catch {
    return unavailable;
  }
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(cookie);
  redirect("/");
}

export async function currentUser() {
  const token = (await cookies()).get(cookie)?.value;
  if (!token) redirect("/");
  const response = await fetch(api + "/api/session", {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store",
    signal: AbortSignal.timeout(10000),
  }).catch(() => null);
  if (response?.status === 401 || response?.status === 403) redirect("/");
  if (!response?.ok) return null;
  const profile = await response.json();
  return { identifier: profile.identificador, name: profile.nombre, email: profile.correo };
}
