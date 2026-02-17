"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Award, BookMarked, CheckCircle, XCircle } from "lucide-react";
import { kardexData, alumnoData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const fadeUp = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } },
};

export default function KardexPage() {
  const [selectedCuatrimestre, setSelectedCuatrimestre] = useState(
    alumnoData.cuatrimestre
  );

  const cuatrimestre = kardexData.find((c) => c.numero === selectedCuatrimestre);

  const totalAprobadas = kardexData
    .flatMap((c) => c.materias)
    .filter((m) => m.estado === "aprobado" && m.final > 0).length;
  const totalMaterias = kardexData.flatMap((c) => c.materias).length;

  return (
    <div className="mx-auto max-w-7xl animate-in fade-in duration-700 space-y-10 pb-20">
      {/* Precision Header */}
      <div className="flex flex-col gap-2 px-4 md:px-0">
        <h1 className="text-3xl font-black text-foreground tracking-tighter uppercase">Kardex Academico</h1>
        <p className="text-xs font-bold text-muted-foreground/60 tracking-wider">REGISTRO HISTORICO DE CALIFICACIONES</p>
      </div>

      {/* Analytics Grid */}
      <div className="grid gap-6 sm:grid-cols-3">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="group relative flex flex-col items-start rounded-[2rem] border border-border/40 bg-background/40 p-6 backdrop-blur-2xl transition-all hover:bg-background/60 hover:border-accent/30"
        >
          <div className="flex w-full items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Promedio General</p>
            <TrendingUp className="h-4 w-4 text-accent/30 group-hover:text-accent transition-colors" />
          </div>
          <p className="mt-4 text-4xl font-black text-accent tracking-tighter">{alumnoData.promedioGeneral.toFixed(1)}</p>
          <p className="mt-1 text-[10px] font-bold text-muted-foreground/40">Desempeño Global</p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.1 }}
          className="group relative flex flex-col items-start rounded-[2rem] border border-border/40 bg-background/40 p-6 backdrop-blur-2xl transition-all hover:bg-background/60 hover:border-accent/30"
        >
          <div className="flex w-full items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Creditos</p>
            <BookMarked className="h-4 w-4 text-muted-foreground/20 group-hover:text-foreground transition-colors" />
          </div>
          <p className="mt-4 text-4xl font-black text-foreground tracking-tighter">
            {alumnoData.creditosAcumulados}
            <span className="text-xl text-muted-foreground/30 ml-2">/ {alumnoData.creditosTotales}</span>
          </p>
          <p className="mt-1 text-[10px] font-bold text-muted-foreground/40">Avance Curricular</p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className="group relative flex flex-col items-start rounded-[2rem] border border-border/40 bg-background/40 p-6 backdrop-blur-2xl transition-all hover:bg-background/60 hover:border-accent/30"
        >
          <div className="flex w-full items-center justify-between">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Materias</p>
            <Award className="h-4 w-4 text-muted-foreground/20 group-hover:text-foreground transition-colors" />
          </div>
          <p className="mt-4 text-4xl font-black text-foreground tracking-tighter">
            {totalAprobadas}
            <span className="text-xl text-muted-foreground/30 ml-2">/ {totalMaterias}</span>
          </p>
          <p className="mt-1 text-[10px] font-bold text-muted-foreground/40">Acreditaciones Totales</p>
        </motion.div>
      </div>

      {/* Temporal Selector */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide px-4 md:px-0"
      >
        {kardexData.map((c) => (
          <button
            key={c.numero}
            type="button"
            onClick={() => setSelectedCuatrimestre(c.numero)}
            className={cn(
              "shrink-0 rounded-2xl px-6 py-3 text-xs font-black uppercase tracking-widest transition-all",
              selectedCuatrimestre === c.numero
                ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20 scale-105"
                : "bg-secondary/40 text-muted-foreground/60 hover:bg-secondary/60 hover:text-foreground active:scale-95"
            )}
          >
            {c.numero}° Cuatri
          </button>
        ))}
      </motion.div>

      {/* Performance Ledger */}
      <AnimatePresence mode="wait">
        {cuatrimestre && (
          <motion.div
            key={cuatrimestre.numero}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            {/* Context Card */}
            <div className="flex items-center justify-between rounded-[2.5rem] border border-border/40 bg-background/40 p-8 backdrop-blur-3xl">
              <div>
                <p className="text-xl font-black text-foreground tracking-tighter">
                  {cuatrimestre.numero}o Cuatrimestre
                </p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 mt-1">
                  {cuatrimestre.periodo}
                </p>
              </div>
              <div className="text-right">
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40 mb-1">Puntaje Periodo</p>
                <p className="text-3xl font-black text-foreground tracking-tighter">
                  {cuatrimestre.promedio > 0 ? cuatrimestre.promedio.toFixed(1) : "---"}
                </p>
              </div>
            </div>

            {/* Matrix Table */}
            <div className="overflow-hidden rounded-[2.5rem] border border-border/40 bg-background/20 backdrop-blur-xl">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/40 bg-secondary/20">
                    <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Clave</th>
                    <th className="px-8 py-5 text-left text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Materia</th>
                    <th className="hidden px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 sm:table-cell">P1</th>
                    <th className="hidden px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 sm:table-cell">P2</th>
                    <th className="hidden px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 sm:table-cell">P3</th>
                    <th className="px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Final</th>
                    <th className="px-8 py-5 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/20">
                  {cuatrimestre.materias.map((materia, i) => (
                    <motion.tr
                      key={materia.clave}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group transition-all hover:bg-secondary/10"
                    >
                      <td className="px-8 py-6">
                        <span className="font-mono text-[10px] font-bold text-muted-foreground/40 group-hover:text-accent/60 transition-colors">
                          {materia.clave}
                        </span>
                      </td>
                      <td className="px-8 py-6 text-sm font-bold text-foreground/80 tracking-tight">
                        {materia.nombre}
                      </td>
                      <td className="hidden px-8 py-6 text-center text-xs font-bold text-muted-foreground/40 sm:table-cell">
                        {materia.parcial1 > 0 ? materia.parcial1 : "-"}
                      </td>
                      <td className="hidden px-8 py-6 text-center text-xs font-bold text-muted-foreground/40 sm:table-cell">
                        {materia.parcial2 > 0 ? materia.parcial2 : "-"}
                      </td>
                      <td className="hidden px-8 py-6 text-center text-xs font-bold text-muted-foreground/40 sm:table-cell">
                        {materia.parcial3 > 0 ? materia.parcial3 : "-"}
                      </td>
                      <td className="px-8 py-6 text-center font-black text-foreground">
                        {materia.final > 0 ? materia.final : "---"}
                      </td>
                      <td className="px-8 py-6 text-center">
                        {materia.final > 0 ? (
                          materia.estado === "aprobado" ? (
                            <div className="inline-flex items-center gap-2 rounded-xl bg-accent/10 px-4 py-1.5 text-[9px] font-black uppercase tracking-widest text-accent">
                              <CheckCircle className="h-3 w-3" />
                              OK
                            </div>
                          ) : (
                            <div className="inline-flex items-center gap-2 rounded-xl bg-destructive/10 px-4 py-1.5 text-[9px] font-black uppercase tracking-widest text-destructive">
                              <XCircle className="h-3 w-3" />
                              REPR
                            </div>
                          )
                        ) : (
                          <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground/30">
                            Cursando
                          </span>
                        )}
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end px-8 text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground/20">
              Total Creditos Periodo: {cuatrimestre.creditosObtenidos}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
