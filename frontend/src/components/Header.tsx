"use client";
import { useState } from "react";
import { Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
const links = [
  "Inicio",
  "Conozca quiénes somos",
  "Servicios que ofrecemos",
  "Proyectos realizados",
  "Comunícate con nosotros",
];
export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="contact-strip">
        <div className="container contact-strip__inner">
          <span>
            <Phone size={11} /> (+57) 300 3327676
          </span>
          <span>
            <Mail size={11} /> contactanos@ingeindustrial.com.co
          </span>
          <span>
            <MapPin size={11} /> Calle 27A #58 B - 39
          </span>
        </div>
      </div>
      <div className="nav-row">
        <div className="container nav-row__inner">
          <Logo />
          <button
            className="menu-toggle"
            aria-label="Abrir menú"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav className={`main-nav ${open ? "main-nav--open" : ""}`}>
            {links.map((link, i) => (
              <a
                key={link}
                href={i === 0 ? "/" : "#"}
                className={i === 0 ? "active" : ""}
                onClick={(e) => {
                  if (i !== 0) e.preventDefault();
                  setOpen(false);
                }}
              >
                {link}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
