"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  User,
  Download,
  ChevronRight,
  Search,
  BadgeCheck,
  ArrowUpDown,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

const days = ["Lu", "Ma", "Mi", "Ju", "Vi"];
const slots = ["16:00", "17:00", "18:00", "19:00", "20:00", "21:00"];

interface Subject {
  name: string;
  profCode: string;
  group: string;
}

const schedule: Record<string, Record<string, Subject | null>> = {
  "16:00": {
    Lu: null,
    Ma: { name: "MATEMÁTICAS PARA INGENIERÍA I", profCode: "IC", group: "IDGSBIS72N" },
    Mi: null, Ju: null, Vi: null
  },
  "17:00": {
    Lu: { name: "ADMINISTRACIÓN DEL TIEMPO", profCode: "MG", group: "IDGSBIS72N" },
    Ma: { name: "MATEMÁTICAS PARA INGENIERÍA I", profCode: "IC", group: "IDGSBIS72N" },
    Mi: { name: "SEGURIDAD INFORMÁTICA", profCode: "MG", group: "IDGSBIS72N" },
    Ju: { name: "IDIOMAS VI", profCode: "AC", group: "IDGSBIS72N" },
    Vi: { name: "ARQUITECTURAS DE SOFTWARE", profCode: "RA", group: "IDGSBIS72N" }
  },
  "18:00": {
    Lu: { name: "METODOLOGÍAS PARA EL DESARROLLO DE PROYECTOS", profCode: "MM", group: "IDGSBIS72N" },
    Ma: { name: "SEGURIDAD INFORMÁTICA", profCode: "MG", group: "IDGSBIS72N" },
    Mi: { name: "ARQUITECTURAS DE SOFTWARE", profCode: "RA", group: "IDGSBIS72N" },
    Ju: { name: "IDIOMAS VI", profCode: "AC", group: "IDGSBIS72N" },
    Vi: { name: "ARQUITECTURAS DE SOFTWARE", profCode: "RA", group: "IDGSBIS72N" }
  },
  "19:00": {
    Lu: { name: "METODOLOGÍAS PARA EL DESARROLLO DE PROYECTOS", profCode: "MM", group: "IDGSBIS72N" },
    Ma: { name: "MATEMÁTICAS PARA INGENIERÍA I", profCode: "IC", group: "IDGSBIS72N" },
    Mi: { name: "EXPERIENCIA DE USUARIO", profCode: "MG", group: "IDGSBIS72N" },
    Ju: { name: "IDIOMAS VI", profCode: "AC", group: "IDGSBIS72N" },
    Vi: { name: "METODOLOGÍAS PARA EL DESARROLLO DE PROYECTOS", profCode: "MM", group: "IDGSBIS72N" }
  },
  "20:00": {
    Lu: { name: "ARQUITECTURAS DE SOFTWARE", profCode: "RA", group: "IDGSBIS72N" },
    Ma: { name: "MATEMÁTICAS PARA INGENIERÍA I", profCode: "IC", group: "IDGSBIS72N" },
    Mi: { name: "EXPERIENCIA DE USUARIO", profCode: "MG", group: "IDGSBIS72N" },
    Ju: { name: "ADMINISTRACIÓN DEL TIEMPO", profCode: "MG", group: "IDGSBIS72N" },
    Vi: { name: "IDIOMAS VI", profCode: "AC", group: "IDGSBIS72N" }
  },
  "21:00": {
    Lu: { name: "ARQUITECTURAS DE SOFTWARE", profCode: "RA", group: "IDGSBIS72N" },
    Ma: { name: "SEGURIDAD INFORMÁTICA", profCode: "MG", group: "IDGSBIS72N" },
    Mi: { name: "EXPERIENCIA DE USUARIO", profCode: "MG", group: "IDGSBIS72N" },
    Ju: { name: "ADMINISTRACIÓN DEL TIEMPO", profCode: "MG", group: "IDGSBIS72N" },
    Vi: { name: "IDIOMAS VI", profCode: "AC", group: "IDGSBIS72N" }
  }
};

const professors = [
  { code: "AC", name: "CARRILLO VENEGAS ANTONIO" },
  { code: "IC", name: "CARREÑO MARQUEZ IVAN JALIL ANTON" },
  { code: "MG", name: "GUTIERREZ BACA MIGUEL ANGEL" },
  { code: "MM", name: "MELENDEZ DOMINGUEZ MARTIN DANIEL" },
  { code: "RA", name: "AGUIRRE RODRIGUEZ ROBERTO" }
];

export default function HorariosPage() {
  return (
    <div className="relative min-h-screen bg-[#050505] selection:bg-accent/30 selection:text-white pb-20">
      {/* Dynamic Background Ambiance */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden h-full w-full">
        <div className="absolute top-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute -bottom-[10%] right-[10%] w-[40%] h-[40%] bg-blue-500/5 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 pt-12">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-16"
        >
          <div className="flex items-center gap-6">
            <Link
              href="/portal"
              className="group flex h-14 w-14 items-center justify-center rounded-[1.25rem] bg-secondary/30 border border-white/10 text-foreground backdrop-blur-md transition-all hover:bg-accent hover:border-accent/40 hover:text-accent-foreground active:scale-90"
            >
              <ArrowLeft className="h-7 w-7 transition-transform group-hover:-translate-x-1" />
            </Link>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="h-2 w-2 rounded-full bg-accent animate-ping" />
                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent/80">Gestión de Tiempo</p>
              </div>
              <h1 className="text-5xl font-black tracking-tighter text-white sm:text-6xl">
                Horario <span className="text-white/20 font-light">Escolar</span>
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex flex-col items-end">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Periodo Actual</p>
              <p className="text-sm font-bold text-foreground">ENERO-ABRIL 2026</p>
            </div>
            <button className="flex h-14 items-center gap-3 px-8 rounded-[1.25rem] bg-accent text-accent-foreground font-black text-xs uppercase tracking-widest transition-all hover:scale-105 active:scale-95 shadow-xl shadow-accent/20">
              <Download className="h-4 w-4" />
              Descargar PDF
            </button>
          </div>
        </motion.div>

        {/* Main Schedule Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-background/40 backdrop-blur-3xl"
        >
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="border-b border-white/5 bg-secondary/30">
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40 text-center w-[120px]">Hora</th>
                  {days.map((day) => (
                    <th key={day} className="px-8 py-6 text-center text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 border-l border-white/5">
                      {day === "Lu" ? "Lunes" :
                        day === "Ma" ? "Martes" :
                          day === "Mi" ? "Miércoles" :
                            day === "Ju" ? "Jueves" : "Viernes"}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {slots.map((slot) => (
                  <tr key={slot} className="group/row">
                    <td className="px-8 py-10 bg-secondary/10">
                      <div className="flex flex-col items-center">
                        <span className="text-xl font-black text-foreground tracking-tighter">{slot}</span>
                        <span className="text-[10px] font-bold text-muted-foreground/30 mt-1 uppercase">
                          {parseInt(slot) + 1}:00
                        </span>
                      </div>
                    </td>
                    {days.map((day) => {
                      const sub = schedule[slot][day];
                      return (
                        <td key={`${slot}-${day}`} className="border-l border-white/5 p-2 align-top">
                          {sub ? (
                            <motion.div
                              variants={item}
                              whileHover={{ scale: 1.02, y: -2 }}
                              className="h-full min-h-[140px] flex flex-col justify-between p-5 rounded-3xl bg-accent/5 border border-accent/20 group/cell hover:bg-accent/10 hover:border-accent/40 transition-all cursor-default relative overflow-hidden"
                            >
                              <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/10 blur-2xl opacity-0 group-hover/cell:opacity-100 transition-opacity" />

                              <div className="relative">
                                <p className="text-[10px] font-black text-accent/60 uppercase tracking-widest mb-2 flex items-center gap-2">
                                  <div className="h-1 w-1 rounded-full bg-accent" />
                                  {sub.profCode}
                                </p>
                                <p className="text-[11px] font-black text-foreground leading-tight tracking-tight uppercase group-hover/cell:text-accent transition-colors">
                                  {sub.name}
                                </p>
                              </div>

                              <div className="relative mt-4 flex items-center justify-between">
                                <p className="text-[10px] font-black text-muted-foreground/40">
                                  {sub.group}
                                </p>
                                <div className="h-6 w-6 rounded-lg bg-white/5 flex items-center justify-center text-accent/40">
                                  <BadgeCheck className="h-3 w-3" />
                                </div>
                              </div>
                            </motion.div>
                          ) : (
                            <div className="h-full min-h-[140px] rounded-3xl border border-dashed border-white/[0.03] bg-white/[0.01]" />
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Professor Legend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 p-8 rounded-[2.5rem] border border-white/5 bg-background/40 backdrop-blur-3xl"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="h-10 w-10 rounded-xl bg-accent/20 text-accent flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Referencia de Docentes</p>
              <h2 className="text-xl font-black text-white tracking-tighter">Claustro de Profesores</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {professors.map((p) => (
              <div key={p.code} className="group/prof flex items-center gap-4 p-4 rounded-2xl bg-secondary/20 border border-white/5 hover:border-white/10 hover:bg-secondary/30 transition-all">
                <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-accent/10 text-accent font-black text-xs uppercase shadow-inner group-hover/prof:bg-accent group-hover/prof:text-accent-foreground transition-all">
                  {p.code}
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40 mb-0.5">Nombre Completo</p>
                  <p className="text-sm font-bold text-foreground/80 truncate">{p.name}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Add simple Users icon for the legend
function Users({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
