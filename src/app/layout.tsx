import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "INGE Industrial | Ingeniería y Mantenimiento",
  description:
    "Servicios de ingeniería y mantenimiento industrial. Soluciones innovadoras y eficaces.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
