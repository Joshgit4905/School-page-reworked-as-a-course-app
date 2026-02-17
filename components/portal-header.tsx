"use client";

import { usePathname, useRouter } from "next/navigation";
import { LogOut, Menu, ChevronRight } from "lucide-react";
import { useAuth } from "@/lib/auth-context";

const breadcrumbMap: Record<string, string> = {
  "/portal": "Dashboard",
  "/portal/kardex": "Kardex",
  "/portal/horarios": "Horarios",
  "/portal/bolsa-trabajo": "Bolsa de Trabajo",
  "/portal/tramites": "Tramites",
  "/portal/inscripciones": "Inscripciones",
};

export function PortalHeader({
  onMenuToggle,
}: {
  onMenuToggle: () => void;
}) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const router = useRouter();

  const currentPage = breadcrumbMap[pathname] || "Portal";

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-20 flex h-20 items-center justify-between px-6 md:px-10">
      <div className="flex items-center gap-6">
        {/* Mobile sidebar toggle */}
        <button
          type="button"
          onClick={onMenuToggle}
          className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary/50 text-muted-foreground transition-all hover:bg-secondary hover:text-foreground active:scale-95"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Breadcrumb Path */}
        <nav className="flex items-center gap-3 text-sm font-medium">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/40">Expediente</span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/20" />
          <span className="text-foreground/80">{currentPage}</span>
        </nav>
      </div>

      {/* Senior Identity Suite */}
      <div className="flex items-center gap-6">
        {user && (
          <div className="hidden items-center gap-4 lg:flex">
            <div className="text-right">
              <p className="text-sm font-black text-foreground tracking-tight">
                {user.nombre} <span className="text-foreground/50">{user.apellidos}</span>
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-accent/60">{user.carrera}</p>
            </div>
            <div className="flex h-11 w-11 items-center justify-center rounded-[1rem] border border-border/40 bg-secondary/80 text-sm font-black text-foreground shadow-xl backdrop-blur-md">
              {user.nombre.charAt(0)}
            </div>
          </div>
        )}

        <div className="h-8 w-px bg-border/40" />

        <button
          type="button"
          onClick={handleLogout}
          className="group flex items-center gap-2 rounded-2xl bg-destructive/10 px-5 py-2.5 text-xs font-black uppercase tracking-widest text-destructive transition-all hover:bg-destructive hover:text-destructive-foreground active:scale-95"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden md:inline">Cerrar Sesión</span>
        </button>
      </div>

      {/* Designer Accent Divider */}
      <div className="absolute bottom-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-border/60 to-transparent" />
    </header>
  );
}
