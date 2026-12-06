import Link from "next/link";
import { IndustrialShell } from "@/components/IndustrialShell";
import { PageHero, Gauge } from "@/components/EquipmentUI";
import {
  AirVent,
  CheckCircle2,
  AlertTriangle,
  Clock3,
  Activity,
  Wrench,
  ClipboardList,
  ChartNoAxesColumn,
  BarChart3,
} from "lucide-react";
const bars = [34, 60, 49, 72, 61, 85, 74, 90, 66, 96, 80, 88];
export default function DashboardPage() {
  return (
    <IndustrialShell>
      <PageHero
        section="DASHBOARD"
        title="Aire Acondicionado"
        description="Resumen general del estado, mantenimiento y rendimiento de todos los equipos de aire acondicionado inventariados."
      />
      <main className="dashboard-content">
        <div className="kpi-grid">
          <div className="kpi">
            <AirVent />
            <span>Total de equipos</span>
            <strong>24</strong>
            <small>100% de los equipos</small>
          </div>
          <div className="kpi">
            <Wrench />
            <span>Equipos operativos</span>
            <strong>22</strong>
            <small>91.7% del total</small>
          </div>
          <div className="kpi">
            <AlertTriangle />
            <span>Equipos en mantenimiento</span>
            <strong>2</strong>
            <small>8.3% del total</small>
          </div>
          <div className="kpi">
            <Clock3 />
            <span>Equipos fuera de servicio</span>
            <strong>0</strong>
            <small>0% del total</small>
          </div>
        </div>
        <div className="dashboard-grid">
          <section className="panel">
            <h3>
              <Activity size={17} /> Estado de los equipos
            </h3>
            <div className="status-area">
              <div className="ring-count">
                <strong>24</strong>
                <span>Total equipos</span>
              </div>
              <div className="legend">
                <p>
                  <i className="dot teal-dot" /> Operativos <b>22</b>
                  <small>91.7%</small>
                </p>
                <p>
                  <i className="dot yellow-dot" /> Mantenimiento <b>2</b>
                  <small>8.3%</small>
                </p>
                <p>
                  <i className="dot purple-dot" /> Fuera de servicio <b>0</b>
                  <small>0%</small>
                </p>
              </div>
            </div>
          </section>
          <section className="panel">
            <h3>
              <ClipboardList size={17} /> Valor de equipamientos
            </h3>
            <p className="small-text">
              Comparación de costos por categoría de equipos
            </p>
            <div className="cost-chart">
              <div>
                <span>Mini split</span>
                <i style={{ width: "91%" }} />
                <b>$78.000.000</b>
              </div>
              <div>
                <span>Condensadora</span>
                <i style={{ width: "73%" }} />
                <b>$63.000.000</b>
              </div>
              <div>
                <span>Evaporadora</span>
                <i style={{ width: "53%" }} />
                <b>$45.000.000</b>
              </div>
              <div>
                <span>Ventilación</span>
                <i style={{ width: "37%" }} />
                <b>$32.000.000</b>
              </div>
              <div>
                <span>Otros</span>
                <i style={{ width: "17%" }} />
                <b>$15.000.000</b>
              </div>
            </div>
          </section>
          <section className="panel">
            <h3>
              <Activity size={17} /> Indicador de disponibilidad
            </h3>
            <div className="availability">
              <Gauge value={92} label="Disponibilidad" />
              <div className="line-graph">
                <svg
                  viewBox="0 0 240 78"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <polyline
                    fill="none"
                    stroke="#20b6a6"
                    strokeWidth="2"
                    points="0,43 18,40 36,45 54,30 73,36 93,25 112,28 132,23 151,31 169,17 187,22 207,13 225,17 240,6"
                  />
                </svg>
                <div>ENE　 FEB　 MAR　 ABR　 MAY　 JUN</div>
              </div>
            </div>
          </section>
          <section className="panel">
            <h3>
              <ClipboardList size={17} /> Mantenimientos realizados
            </h3>
            <p className="small-text">Últimos 12 meses</p>
            <div className="bar-chart">
              {bars.map((h, i) => (
                <div key={i}>
                  <i style={{ height: `${h}%` }} />
                  <small>
                    {
                      [
                        "E",
                        "F",
                        "M",
                        "A",
                        "M",
                        "J",
                        "J",
                        "A",
                        "S",
                        "O",
                        "N",
                        "D",
                      ][i]
                    }
                  </small>
                </div>
              ))}
            </div>
          </section>
          <section className="panel">
            <h3>
              <BarChart3 size={17} /> Distribución de equipos por tipo
            </h3>
            <div className="distribution">
              <div className="dist-ring">
                <strong>24</strong>
                <small>Total equipos</small>
              </div>
              <div className="dist-legend">
                <span>
                  Mini split <b>45.8%</b>
                </span>
                <span>
                  Condensadora <b>25.0%</b>
                </span>
                <span>
                  Evaporadora <b>16.7%</b>
                </span>
                <span>
                  Ventilación <b>8.3%</b>
                </span>
                <span>
                  Otros <b>4.2%</b>
                </span>
              </div>
            </div>
          </section>
        </div>
      </main>
    </IndustrialShell>
  );
}
