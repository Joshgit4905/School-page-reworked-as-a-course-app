"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Edit3, Download, GraduationCap, Clock, TrendingUp, CalendarDays, IdCard } from "lucide-react";
import { Alumno } from "@/lib/mock-data";

interface UserHeroProps {
  user: Alumno;
  onEdit?: () => void;
  onExport?: () => void;
}

export function UserHero({ user, onEdit, onExport }: UserHeroProps) {
  const progressPercent = Math.round(
    (user.creditosAcumulados / user.creditosTotales) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative overflow-hidden rounded-[2rem] border border-border/40 bg-background/40 backdrop-blur-2xl shadow-2xl shadow-accent/5"
    >
      {/* Dynamic Mesh Gradient Background */}
      <div className="h-40 w-full relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute -top-1/2 -left-1/4 w-[150%] h-[200%] bg-[radial-gradient(circle_at_50%_50%,hsl(var(--accent)/0.15),transparent_50%)] animate-pulse" />
          <div className="absolute top-0 right-0 w-full h-full bg-[conic-gradient(from_0deg_at_50%_50%,hsl(var(--accent)/0.2),transparent)] opacity-30" />
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background/80 to-transparent" />
      </div>

      <div className="relative px-8 pb-10">
        {/* Profile Identity Mosaic */}
        <div className="-mt-20 flex flex-col items-center gap-6 sm:flex-row sm:items-end">
          <div className="relative group">
            <div className="flex h-36 w-36 items-center justify-center rounded-[2.5rem] border-[6px] border-background bg-secondary/80 text-4xl font-black text-foreground shadow-2xl backdrop-blur-md transition-all duration-500 group-hover:scale-[1.02] group-hover:border-accent/20">
              <span className="bg-gradient-to-br from-foreground to-foreground/50 bg-clip-text text-transparent">
                {user.nombre.charAt(0)}{user.apellidos.charAt(0)}
              </span>
            </div>
            <motion.div
              initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: "spring" }}
              className="absolute -bottom-1 -right-1 flex h-10 w-10 items-center justify-center rounded-2xl border-4 border-background bg-accent text-accent-foreground shadow-xl shadow-accent/20"
            >
              <CheckCircle className="h-5 w-5" />
            </motion.div>
          </div>

          <div className="flex-1 text-center sm:text-left">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <motion.h1
                  initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
                  className="text-3xl font-black tracking-tight text-foreground sm:text-4xl"
                >
                  {user.nombre} <span className="text-foreground/60">{user.apellidos}</span>
                </motion.h1>
                <motion.div
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
                  className="mt-2 flex flex-wrap justify-center items-center gap-3 text-sm font-medium text-muted-foreground sm:justify-start"
                >
                  <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/50 border border-border/50">
                    <GraduationCap className="h-4 w-4 text-accent" />
                    {user.carrera}
                  </span>
                  <span className="text-accent/40">•</span>
                  <span className="font-mono tracking-wider">{user.matricula}</span>
                </motion.div>
              </div>

              <div className="flex items-center justify-center gap-3">
                {onEdit && (
                  <button
                    onClick={onEdit}
                    className="flex items-center gap-2 rounded-2xl border border-accent/20 bg-accent/5 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-accent transition-all hover:bg-accent/10 hover:border-accent/40 active:scale-95"
                  >
                    <Edit3 className="h-4 w-4" />
                    Editar Perfil
                  </button>
                )}
                <Link
                  href="/portal/expediente"
                  className="flex items-center gap-2 rounded-2xl border border-accent/30 bg-accent/20 px-6 py-2.5 text-sm font-black uppercase tracking-widest text-foreground transition-all hover:bg-accent/30 hover:border-accent/50 active:scale-95 shadow-lg shadow-accent/5"
                >
                  <IdCard className="h-4 w-4 text-accent" />
                  Expediente
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Intelligence Grid */}
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "Status Academico", value: user.estatus, icon: CheckCircle, sub: "Vigente 2024" },
            { label: "Promedio Global", value: user.promedioGeneral.toFixed(1), icon: TrendingUp, sub: "Superior al 85%" },
            { label: "Trayectoria", value: `${user.cuatrimestre}° Cuat.`, icon: Clock, sub: `De ${user.totalCuatrimestres}` },
            { label: "Creditos", value: user.creditosAcumulados, icon: GraduationCap, sub: `Meta: ${user.totalCuatrimestres}` },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + (i * 0.1) }}
              className="group relative flex flex-col items-start rounded-3xl border border-border/40 bg-secondary/10 p-5 transition-all hover:bg-secondary/20 hover:border-accent/20"
            >
              <div className="flex w-full items-center justify-between">
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                  {stat.label}
                </p>
                <stat.icon className="h-4 w-4 text-accent/30 transition-colors group-hover:text-accent" />
              </div>
              <p className="mt-3 text-2xl font-black text-foreground tracking-tight">
                {stat.value}
              </p>
              <p className="mt-1 text-[10px] font-medium text-muted-foreground/60 group-hover:text-muted-foreground transition-colors">
                {stat.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Precision Progress Metric */}
        <div className="mt-10">
          <div className="flex items-end justify-between mb-4">
            <div>
              <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Consolidacion de Carrera</p>
              <p className="text-sm font-bold text-foreground mt-1">Avance Curricular</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-black text-accent tracking-tighter">{progressPercent}%</p>
            </div>
          </div>
          <div className="h-3 w-full overflow-hidden rounded-full bg-secondary/50 p-1">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 1.5, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="h-full rounded-full bg-gradient-to-r from-accent/40 via-accent to-accent/60 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:20px_20px] opacity-20" />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
