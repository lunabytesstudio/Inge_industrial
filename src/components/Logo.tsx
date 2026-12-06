import { Settings } from "lucide-react";
export function Logo() {
  return (
    <a
      className="brand"
      href="#inicio"
      aria-label="INGE Industrial, ir al inicio"
    >
      <Settings
        className="brand__icon"
        size={32}
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <span className="brand__copy">
        <strong>INGE INDUSTRIAL</strong>
        <small>INGENIERÍA | MANTENIMIENTO</small>
      </span>
    </a>
  );
}
