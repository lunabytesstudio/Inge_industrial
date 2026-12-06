import { IndustrialShell } from "@/components/IndustrialShell";
import { PageHero, EquipmentTable } from "@/components/EquipmentUI";
export default function EquiposPage() {
  return (
    <IndustrialShell>
      <PageHero
        title="Aire Acondicionado"
        description="Listado y diagnóstico de los equipos de aire acondicionado de la empresa."
      />
      <main className="equipment-page">
        <EquipmentTable />
      </main>
    </IndustrialShell>
  );
}
