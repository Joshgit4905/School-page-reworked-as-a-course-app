"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  TrendingUp,
  BookMarked,
  CalendarDays,
  Target,
  Bell,
  AlertTriangle,
  Info,
  GraduationCap,
  LayoutDashboard,
  FileText,
  CreditCard,
  Briefcase,
  HelpCircle
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { alumnoData, avisosData, eventosCalendario } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { UserHero } from "@/components/user-hero";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const quickLinks = [
  { label: "Kardex", href: "/portal/kardex", icon: FileText },
  { label: "Horarios", href: "/portal/horarios", icon: CalendarDays },
  { label: "Tramites", href: "/portal/tramites", icon: CreditCard },
  { label: "Bolsa de Trabajo", href: "/portal/bolsa-trabajo", icon: Briefcase },
  { label: "Inscripciones", href: "/portal/inscripciones", icon: GraduationCap },
  { label: "Centro de Ayuda", href: "/portal/ayuda", icon: HelpCircle },
];

function DashboardCard({
  title,
  icon: Icon,
  children,
  className
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={fadeUp}
      className={cn(
        "relative group overflow-hidden rounded-[2rem] border border-border/40 bg-background/40 p-6 backdrop-blur-3xl transition-all duration-500 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5",
        className
      )}
    >
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors" />
      <div className="relative">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/80">{title}</h2>
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-secondary/80 text-accent transition-transform group-hover:scale-110">
            <Icon className="h-4 w-4" />
          </div>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

export default function DashboardPage() {
  const { user } = useAuth();
  const data = user || alumnoData;

  const stats = useMemo(
    () => [
      { label: "Promedio General", value: data.promedioGeneral.toFixed(1), icon: TrendingUp, sub: "Excelente desempeño" },
      { label: "Creditos", value: `${data.creditosAcumulados}/${data.creditosTotales}`, icon: BookMarked, sub: "Progreso curricular" },
      { label: "Cuatrimestre", value: `${data.cuatrimestre}° de ${data.totalCuatrimestres}`, icon: CalendarDays, sub: "Fase actual" },
      { label: "Materias", value: "3 En curso", icon: Target, sub: "Periodo 2024" },
    ],
    [data]
  );

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay();
  const monthEvents = eventosCalendario.filter((e) => e.mes === currentMonth + 1);

  return (
    <div className="mx-auto max-w-7xl animate-in fade-in duration-700 space-y-10 pb-20">
      {/* Universal Hero Context */}
      <UserHero
        user={data}
        onEdit={() => console.log("Editar perfil")}
        onExport={() => console.log("Exportar datos")}
      />

      {/* Intelligence Grid */}
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="group relative flex flex-col items-start rounded-[2rem] border border-border/40 bg-background/40 p-6 backdrop-blur-2xl transition-all hover:bg-background/60 hover:border-accent/30"
          >
            <div className="flex w-full items-center justify-between">
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{stat.label}</p>
              <stat.icon className="h-4 w-4 text-accent/30 group-hover:text-accent transition-colors" />
            </div>
            <p className="mt-4 text-3xl font-black text-foreground tracking-tighter">{stat.value}</p>
            <p className="mt-1 text-[10px] font-bold text-muted-foreground/40">{stat.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Alerts & Insights */}
        <div className="lg:col-span-2 space-y-8">
          <DashboardCard title="Avisos Institucionales" icon={Bell} className="h-full">
            <div className="space-y-4">
              {avisosData.slice(0, 3).map((aviso, i) => (
                <div
                  key={aviso.id}
                  className="flex items-start gap-5 p-5 rounded-3xl bg-secondary/20 border border-border/30 hover:border-accent/20 transition-all cursor-pointer group/item"
                >
                  <div className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl group-hover/item:scale-110 transition-transform",
                    aviso.prioridad === 'alta' ? 'bg-accent/10 text-accent' : 'bg-secondary text-muted-foreground/60'
                  )}>
                    {aviso.prioridad === 'alta' ? <AlertTriangle className="h-5 w-5" /> : <Info className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-foreground/90 tracking-tight">{aviso.titulo}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">{aviso.descripcion}</p>
                    <p className="text-[10px] font-bold text-muted-foreground/30 mt-2 uppercase tracking-widest">{aviso.fecha}</p>
                  </div>
                </div>
              ))}
            </div>
          </DashboardCard>
        </div>

        {/* Temporal Layer (Calendar) */}
        <DashboardCard title="Agenda Escolar" icon={CalendarDays}>
          <div className="mb-6 flex items-end justify-between">
            <p className="text-2xl font-black text-foreground tracking-tighter capitalize">
              {today.toLocaleDateString("es-MX", { month: "long" })}
            </p>
            <p className="text-[10px] font-bold text-muted-foreground/40">{currentYear}</p>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center mb-6">
            {["D", "L", "M", "M", "J", "V", "S"].map((d) => (
              <div key={d} className="text-[9px] font-black text-muted-foreground/20 py-2">{d}</div>
            ))}
            {Array.from({ length: firstDayOfWeek }).map((_, i) => <div key={i} />)}
            {Array.from({ length: daysInMonth }).map((_, i) => {
              const day = i + 1;
              const isToday = day === today.getDate();
              const hasEvent = monthEvents.some((e) => e.dia === day);
              return (
                <div
                  key={day}
                  className={cn(
                    "relative h-8 w-8 text-[11px] font-bold flex items-center justify-center rounded-xl transition-all",
                    isToday ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20" :
                      hasEvent ? "bg-secondary text-foreground" : "text-muted-foreground/40 hover:bg-secondary/40"
                  )}
                >
                  {day}
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pt-6 border-t border-border/30">
            {monthEvents.slice(0, 2).map((evento) => (
              <div key={evento.titulo} className="flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-accent" />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-foreground truncate">{evento.titulo}</p>
                  <p className="text-[10px] text-muted-foreground/60">{evento.dia} de {today.toLocaleDateString("es-MX", { month: "short" })}</p>
                </div>
              </div>
            ))}
          </div>
        </DashboardCard>
      </div>

      {/* Action Mosaic (Quick Links) */}
      <motion.div variants={fadeUp} className="space-y-6">
        <h2 className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/40 ml-4">Atajos de Gestion</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {quickLinks.map((link, i) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative overflow-hidden flex flex-col items-center justify-center gap-4 p-8 rounded-[2rem] border border-border/40 bg-background/40 backdrop-blur-3xl transition-all duration-500 hover:border-accent/30 hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/5"
            >
              <div className="h-12 w-12 rounded-[1.25rem] bg-secondary flex items-center justify-center text-muted-foreground/60 group-hover:bg-accent/10 group-hover:text-accent transition-all duration-500">
                <link.icon className="h-6 w-6" />
              </div>
              <span className="text-xs font-black tracking-tight text-foreground/80">{link.label}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
