import { currentUser, logout } from "@/lib/session";
import { ShellMenu } from "./ShellMenu";

export async function IndustrialShell({ children }: { children: React.ReactNode }) {
  const user = await currentUser();
  if (!user) {
    return (
      <main className="panel">
        <p role="alert">No se pudo verificar tu sesión. Recarga la página para reintentar.</p>
        <form action={logout}><button>Cerrar sesión</button></form>
      </main>
    );
  }
  return <ShellMenu user={user}>{children}</ShellMenu>;
}
