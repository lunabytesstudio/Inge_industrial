"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Eye,
  Plus,
  CalendarDays,
  Clock3,
  CheckCircle2,
  AlertTriangle,
  Activity,
  Wind,
  AirVent,
} from "lucide-react";
export type Equipment = {
  id: number;
  name: string;
  asset: string;
  serial: string;
  date: string;
  status: string;
};
export const equipment: Equipment[] = [
  {
    id: 1,
    name: "Aire Acondicionado Oficina Principal",
    asset: "2025-001-15",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 2,
    name: "Aire Acondicionado",
    asset: "2025-001-10",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 3,
    name: "Unidad Condensadora Piso 1",
    asset: "2025-001-06",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 4,
    name: "Aire Acondicionado Sala de Ventas",
    asset: "2025-001-04",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 5,
    name: "Aire Split 18.000 BTU",
    asset: "2025-001-03",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 6,
    name: "Unidad Central Piso 2",
    asset: "2025-001-09",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 7,
    name: "Aire Acondicionado Recepción",
    asset: "2025-001-11",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
  {
    id: 8,
    name: "Aire Acondicionado Almacén",
    asset: "2025-001-12",
    serial: "2025-04-18",
    date: "2025-05-21",
    status: "Operativo",
  },
];
export function PageHero({
  section,
  title,
  description,
  crumb,
}: {
  section?: string;
  title: string;
  description: string;
  crumb?: string;
}) {
  return (
    <div className="page-hero">
      <div className="page-hero-overlay" />
      <div className="page-hero-content">
        {crumb && <p className="crumb">{crumb}</p>}
        <strong className="eyebrow">{section || "EQUIPOS"}</strong>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
export function Gauge({
  value,
  label,
  color = "teal",
  size = "large",
}: {
  value: number;
  label?: string;
  color?: "teal" | "yellow";
  size?: "large" | "small";
}) {
  return (
    <div
      className={`gauge ${size} ${color}`}
      style={{ "--value": `${value}%` } as React.CSSProperties}
    >
      <div className="gauge-inner">
        <strong>{value}%</strong>
        {label && <small>{label}</small>}
      </div>
    </div>
  );
}
export function EquipmentTable({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("Todos los estados");
  const [page, setPage] = useState(1);
  const list = equipment.filter(
    (x) =>
      x.name.toLowerCase().includes(query.toLowerCase()) &&
      (status === "Todos los estados" || x.status === status),
  );
  const visible = compact
    ? list.slice(0, 5)
    : list.slice((page - 1) * 6, page * 6);
  return (
    <>
      <div className="filters">
        <label className="search-box">
          <Search size={16} />
          <input
            placeholder="Buscar equipo..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </label>
        {!compact && (
          <>
            <label className="filter-select">
              <CalendarDays size={15} />
              <select aria-label="Filtrar por fecha">
                <option>Todas las fechas</option>
              </select>
            </label>
            <label className="filter-select">
              <SlidersHorizontal size={15} />
              <select
                value={status}
                onChange={(e) => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                aria-label="Filtrar estado"
              >
                <option>Todos los estados</option>
                <option>Operativo</option>
              </select>
            </label>
            <button
              className="refresh-btn"
              onClick={() => {
                setQuery("");
                setStatus("Todos los estados");
                setPage(1);
              }}
            >
              Actualizar
            </button>
          </>
        )}
      </div>
      <div className="table-scroll">
        <table className="data-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Nombre del equipo</th>
              <th>Fecha de instalación</th>
              <th>Último mantenimiento</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {visible.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.serial}</td>
                <td>{item.date}</td>
                <td>
                  <span className="status-dot" /> {item.status}
                </td>
                <td>
                  <Link href={`/equipos/${item.id}`} className="view-link">
                    <Eye size={14} /> Ver más <ChevronDown size={12} />
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="table-footer">
        <span>
          Mostrando {visible.length} de {list.length} registros
        </span>
        <div className="pagination">
          <button onClick={() => setPage(Math.max(1, page - 1))}>‹</button>
          <button className="page-active">{page}</button>
          <button
            onClick={() =>
              setPage(
                Math.min(Math.max(1, Math.ceil(list.length / 6)), page + 1),
              )
            }
          >
            ›
          </button>
        </div>
      </div>
    </>
  );
}
export function EquipmentInfo() {
  return (
    <article className="panel equip-info">
      <h3>
        <AirVent size={18} /> Información del equipo
      </h3>
      <img
        className="equipment-photo"
        src="/images/aire-acondicionado.jpg"
        alt="Unidad de aire acondicionado"
      />
      <div className="equipment-title">
        <strong>
          Aire Acondicionado
          <br />
          Mini Split 18.000 BTU
        </strong>
        <span className="chip">Operativo</span>
      </div>
      <div className="info-fields">
        <p>
          <span>Marca</span>
          <strong>Samsung</strong>
        </p>
        <p>
          <span>Modelo</span>
          <strong>Mini Split</strong>
        </p>
        <p>
          <span>Serial</span>
          <strong>AC-2025-001</strong>
        </p>
        <p>
          <span>Capacidad</span>
          <strong>18.000 BTU</strong>
        </p>
        <p>
          <span>Tipo</span>
          <strong>Mini Split</strong>
        </p>
      </div>
      <div className="info-two">
        <div>
          <CalendarDays size={16} />
          <small>Fecha de instalación</small>
          <strong>2025-01-15</strong>
        </div>
        <div>
          <Clock3 size={16} />
          <small>Último mantenimiento</small>
          <strong>2025-05-21</strong>
        </div>
      </div>
      <h4>Descripción</h4>
      <p className="muted">
        Equipo de aire acondicionado de tipo mini split de 18.000 BTU, instalado
        para climatización del área.
      </p>
    </article>
  );
}
