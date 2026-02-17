"use client";

import React from "react"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileText,
  CheckCircle,
  CreditCard,
  Award,
  ClipboardList,
  Receipt,
  Clock,
  X,
  Loader2,
  Check,
  Send,
} from "lucide-react";
import {
  tramitesDisponibles,
  solicitudesHistorial,
  type Tramite,
  type SolicitudTramite,
} from "@/lib/mock-data";

const iconMap: Record<string, React.ElementType> = {
  FileText,
  CheckCircle,
  CreditCard,
  Award,
  ClipboardList,
  Receipt,
};

const estadoStyles: Record<string, string> = {
  Pendiente: "bg-secondary text-muted-foreground",
  "En proceso": "bg-accent/10 text-accent",
  Completado: "bg-accent/5 text-accent",
};

const estadoIcons: Record<string, React.ElementType> = {
  Pendiente: Clock,
  "En proceso": Loader2,
  Completado: Check,
};

export default function TramitesPage() {
  const [selectedTramite, setSelectedTramite] = useState<Tramite | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [solicitudes, setSolicitudes] = useState<SolicitudTramite[]>(solicitudesHistorial);

  const handleSolicitar = async () => {
    if (!selectedTramite) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsSubmitting(false);
    setShowSuccess(true);

    // Add to history
    const newSolicitud: SolicitudTramite = {
      id: Date.now().toString(),
      tramiteNombre: selectedTramite.nombre,
      fechaSolicitud: new Date().toISOString().split("T")[0],
      estado: "Pendiente",
    };
    setSolicitudes((prev) => [newSolicitud, ...prev]);

    setTimeout(() => {
      setShowSuccess(false);
      setSelectedTramite(null);
    }, 2000);
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tramites</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Solicita constancias, credenciales y otros documentos oficiales.
        </p>
      </div>

      {/* Available tramites grid */}
      <div>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tramites Disponibles
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tramitesDisponibles.map((tramite, i) => {
            const Icon = iconMap[tramite.icono] || FileText;
            return (
              <motion.button
                key={tramite.id}
                type="button"
                onClick={() => {
                  setShowSuccess(false);
                  setSelectedTramite(tramite);
                }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="group w-full rounded-xl border border-border bg-background p-5 text-left transition-all hover:border-accent/30 hover:shadow-[0_0_20px_hsl(152_70%_40%/0.06)]"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-secondary transition-colors group-hover:bg-accent/10">
                    <Icon className="h-5 w-5 text-muted-foreground transition-colors group-hover:text-accent" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                      {tramite.nombre}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {tramite.descripcion}
                    </p>
                    <div className="mt-3 flex items-center gap-3 text-[10px] text-muted-foreground">
                      <span>{tramite.costo}</span>
                      <span className="h-0.5 w-0.5 rounded-full bg-muted-foreground" />
                      <span>{tramite.tiempoEntrega}</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Solicitudes history */}
      <div>
        <h2 className="mb-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Historial de Solicitudes
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-secondary/30">
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tramite
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Fecha
                </th>
                <th className="px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Estado
                </th>
              </tr>
            </thead>
            <tbody>
              {solicitudes.map((sol, i) => {
                const EstadoIcon = estadoIcons[sol.estado] || Clock;
                return (
                  <motion.tr
                    key={sol.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                    className="border-b border-border/30 transition-colors hover:bg-secondary/20"
                  >
                    <td className="px-4 py-3 text-sm font-medium text-foreground">
                      {sol.tramiteNombre}
                    </td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {sol.fechaSolicitud}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${estadoStyles[sol.estado]}`}
                      >
                        <EstadoIcon
                          className={`h-3 w-3 ${
                            sol.estado === "En proceso" ? "animate-spin" : ""
                          }`}
                        />
                        {sol.estado}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Solicitud modal */}
      <AnimatePresence>
        {selectedTramite && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
              onClick={() => {
                if (!isSubmitting) {
                  setSelectedTramite(null);
                  setShowSuccess(false);
                }
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
            >
              <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />

              {!isSubmitting && !showSuccess && (
                <button
                  type="button"
                  onClick={() => setSelectedTramite(null)}
                  className="absolute right-4 top-5 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                  aria-label="Cerrar"
                >
                  <X className="h-4 w-4" />
                </button>
              )}

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {showSuccess ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="flex flex-col items-center py-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 15 }}
                        className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/10"
                      >
                        <Check className="h-8 w-8 text-accent" />
                      </motion.div>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-lg font-semibold text-foreground"
                      >
                        Solicitud Enviada
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="mt-1 text-sm text-muted-foreground text-center"
                      >
                        Tu solicitud de {selectedTramite.nombre.toLowerCase()} ha sido registrada.
                      </motion.p>
                    </motion.div>
                  ) : isSubmitting ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex flex-col items-center py-12"
                    >
                      <Loader2 className="h-8 w-8 animate-spin text-accent" />
                      <p className="mt-4 text-sm text-muted-foreground">
                        Procesando solicitud...
                      </p>
                    </motion.div>
                  ) : (
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                      <h2 className="text-lg font-bold text-foreground">
                        Solicitar {selectedTramite.nombre}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {selectedTramite.descripcion}
                      </p>

                      <div className="mt-5 space-y-4">
                        <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3 text-sm">
                          <span className="text-muted-foreground">Costo</span>
                          <span className="font-semibold text-foreground">
                            {selectedTramite.costo}
                          </span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-secondary/50 p-3 text-sm">
                          <span className="text-muted-foreground">Tiempo de entrega</span>
                          <span className="font-semibold text-foreground">
                            {selectedTramite.tiempoEntrega}
                          </span>
                        </div>

                        {/* Motivo */}
                        <div className="space-y-2">
                          <label htmlFor="motivo" className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                            Motivo (opcional)
                          </label>
                          <textarea
                            id="motivo"
                            rows={3}
                            placeholder="Indica el motivo de tu solicitud..."
                            className="w-full rounded-xl border border-border bg-secondary/50 p-3 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20 resize-none"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={handleSolicitar}
                          className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
                        >
                          <Send className="h-4 w-4" />
                          Enviar Solicitud
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
