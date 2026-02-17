"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  GraduationCap,
  Clock,
  Briefcase,
  FileText,
  BookOpen,
  X,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";

const sidebarGroups = [
  {
    title: "General",
    links: [
      { label: "Dashboard", href: "/portal", icon: LayoutDashboard },
    ],
  },
  {
    title: "Academico",
    links: [
      { label: "Kardex", href: "/portal/kardex", icon: GraduationCap },
      { label: "Horarios", href: "/portal/horarios", icon: Clock },
      { label: "Inscripciones", href: "/portal/inscripciones", icon: BookOpen },
    ],
  },
  {
    title: "Servicios",
    links: [
      { label: "Bolsa de Trabajo", href: "/portal/bolsa-trabajo", icon: Briefcase },
      { label: "Tramites", href: "/portal/tramites", icon: FileText },
    ],
  },
];

export function PortalSidebar({
  onToggle,
}: {
  collapsed?: boolean;
  onToggle: () => void;
}) {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <aside
      className="flex h-full w-72 flex-col border-r border-border/40 bg-background/60 backdrop-blur-3xl"
    >
      {/* Header with Close Button */}
      <div className="flex h-20 items-center justify-between px-6">
        <Link href="/portal" className="flex items-center gap-4">
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent shadow-lg shadow-accent/20">
            <span className="text-sm font-black text-accent-foreground uppercase tracking-tighter">P</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-black text-foreground tracking-tight">PROYECTA</span>
            <span className="text-[9px] font-black uppercase tracking-[0.25em] text-accent/60">UTCH SYSTEM</span>
          </div>
        </Link>
        <button
          onClick={onToggle}
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/50 text-muted-foreground hover:bg-secondary hover:text-foreground active:scale-95 transition-all"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigator Layer */}
      <nav className="flex-1 overflow-y-auto px-4 py-8 scrollbar-hide">
        <div className="space-y-8">
          {sidebarGroups.map((group) => (
            <div key={group.title} className="space-y-2">
              <p className="px-3 text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/30 mb-4">
                {group.title}
              </p>
              <div className="space-y-1">
                {group.links.map((link) => {
                  const isActive =
                    link.href === "/portal"
                      ? pathname === "/portal"
                      : pathname.startsWith(link.href);

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={cn(
                        "group relative flex items-center gap-4 rounded-2xl px-3 py-3 text-sm font-bold transition-all duration-300",
                        isActive
                          ? "bg-secondary/80 text-foreground shadow-lg shadow-black/5"
                          : "text-muted-foreground/60 hover:bg-secondary/40 hover:text-foreground"
                      )}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-active"
                          className="absolute -left-1 top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-accent"
                          transition={{ type: "spring", stiffness: 350, damping: 25 }}
                        />
                      )}

                      <link.icon
                        className={cn(
                          "h-5 w-5 shrink-0 transition-all duration-300",
                          isActive ? "text-accent scale-110" : "text-muted-foreground/40 group-hover:text-foreground group-hover:scale-105"
                        )}
                      />

                      <span className="truncate tracking-tight">{link.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </nav>

      {/* User Tier Footnote */}
      <div className="p-4">
        {user && (
          <div className="flex items-center gap-4 rounded-2xl bg-secondary/30 p-3 border border-border/20">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border/40 bg-background/60 text-xs font-black text-foreground shadow-inner">
              {user.nombre.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-black text-foreground tracking-tight">
                {user.nombre}
              </p>
              <p className="truncate text-[9px] font-bold uppercase tracking-wider text-muted-foreground/50">
                Mat. {user.matricula}
              </p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
