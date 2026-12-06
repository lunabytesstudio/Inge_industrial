import Link from "next/link";
import { IndustrialShell } from "@/components/IndustrialShell";
import { PageHero, Gauge, EquipmentInfo } from "@/components/EquipmentUI";
import {
  Activity,
  ClipboardList,
  Wrench,
  ShieldCheck,
  Plus,
} from "lucide-react";
export default function EquipmentDetail() {
  return (
    <IndustrialShell>
      <PageHero
        title="Aire Acondicionado"
        description="Historial, indicadores y documentación del equipo."
        crumb="Equipos　›　Aire Acondicionado　›　Detalle del equipo"
      />
      <main className="detail-content">
        <div className="detail-actions">
          <Link href="/equipos">‹　Volver a equipos</Link>
        </div>
        <div className="detail-grid">
          <div className="detail-left">
            <div className="panel">
              <div className="panel-title">
                <h3>
                  <ClipboardList size={17} /> Mantenimientos realizados
                </h3>
                <span className="chip">Historial</span>
              </div>
              <div className="log-summary">
                <p>Historial de intervenciones del equipo</p>
                <div>
                  Preventivo　　2025-05-21
                  <br />
                  Correctivo　　 2025-04-13
                  <br />
                  Preventivo　　2025-02-10
                </div>
              </div>
              <div className="detail-stat-grid">
                <div>
                  <Gauge value={87} size="small" />
                  <span>Indicador de disponibilidad</span>
                </div>
                <div>
                  <Gauge value={92} size="small" color="yellow" />
                  <span>Índice de cumplimiento</span>
                </div>
                <div>
                  <strong>$ 4.520.000</strong>
                  <span>Costo total de mantenimiento</span>
                </div>
              </div>
            </div>
            <div className="panel history-panel">
              <h3>
                <Wrench size={17} /> Historial de mantenimientos
              </h3>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Tipo de mantenimiento</th>
                      <th>Fecha</th>
                      <th>Descripción</th>
                      <th>Técnico</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      "Preventivo",
                      "Correctivo",
                      "Preventivo",
                      "Correctivo",
                      "Preventivo",
                    ].map((kind, i) => (
                      <tr key={i}>
                        <td>{i + 1}</td>
                        <td>{kind}</td>
                        <td>2025-05-{21 - i * 3}</td>
                        <td>
                          {kind === "Preventivo"
                            ? "Revisión general y limpieza"
                            : "Cambio de componente"}
                        </td>
                        <td>Juan Pérez</td>
                        <td>◉</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-footer">
                <span>Mostrando 5 de 5 registros</span>
                <div className="pagination">
                  <button className="page-active">1</button>
                </div>
              </div>
            </div>
          </div>
          <EquipmentInfo />
        </div>
      </main>
    </IndustrialShell>
  );
}
