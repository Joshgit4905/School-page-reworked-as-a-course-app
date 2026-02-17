"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle,
  Clock,
  Users,
  MapPin,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Download,
  Check,
} from "lucide-react";
import { materiasDisponibles, type MateriaDisponible } from "@/lib/mock-data";

const CREDITOS_MAX = 30;

const steps = [
  { number: 1, label: "Seleccion de Materias" },
  { number: 2, label: "Revision" },
  { number: 3, label: "Confirmacion" },
];

export default function InscripcionesPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isConfirming, setIsConfirming] = useState(false);

  const selectedMaterias = useMemo(
    () => materiasDisponibles.filter((m) => selectedIds.has(m.id)),
    [selectedIds]
  );

  const totalCreditos = useMemo(
    () => selectedMaterias.reduce((acc, m) => acc + m.creditos, 0),
    [selectedMaterias]
  );

  const toggleMateria = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        // Check credit limit
        const materia = materiasDisponibles.find((m) => m.id === id);
        if (materia && totalCreditos + materia.creditos <= CREDITOS_MAX) {
          next.add(id);
        }
      }
      return next;
    });
  };

  const handleConfirm = async () => {
    setIsConfirming(true);
    await new Promise((r) => setTimeout(r, 2000));
    setIsConfirming(false);
    setCurrentStep(3);
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Inscripciones</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Selecciona tus materias para el proximo cuatrimestre.
        </p>
      </div>

      {/* Stepper */}
      <div className="flex items-center justify-center gap-0">
        {steps.map((step, i) => (
          <div key={step.number} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                  currentStep > step.number
                    ? "bg-accent text-accent-foreground"
                    : currentStep === step.number
                      ? "bg-accent text-accent-foreground ring-4 ring-accent/20"
                      : "bg-secondary text-muted-foreground"
                }`}
              >
                {currentStep > step.number ? (
                  <Check className="h-4 w-4" />
                ) : (
                  step.number
                )}
              </div>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  currentStep >= step.number
                    ? "text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div
                className={`mx-3 h-px w-8 sm:w-16 transition-colors ${
                  currentStep > step.number ? "bg-accent" : "bg-border"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="h-1 w-full overflow-hidden rounded-full bg-secondary">
        <motion.div
          animate={{ width: `${(currentStep / steps.length) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full bg-accent"
        />
      </div>

      {/* Step content */}
      <AnimatePresence mode="wait">
        {/* STEP 1: Selection */}
        {currentStep === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            {/* Credits counter */}
            <div className="flex items-center justify-between rounded-xl border border-border bg-background p-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Creditos seleccionados
                </p>
                <p className="mt-1 text-2xl font-bold text-foreground">
                  {totalCreditos}
                  <span className="text-base font-normal text-muted-foreground">
                    /{CREDITOS_MAX}
                  </span>
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">
                  {selectedIds.size} materia{selectedIds.size !== 1 ? "s" : ""}
                </p>
                <div className="mt-1 h-2 w-32 overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    animate={{
                      width: `${(totalCreditos / CREDITOS_MAX) * 100}%`,
                    }}
                    className="h-full rounded-full bg-accent"
                  />
                </div>
              </div>
            </div>

            {/* Materias list */}
            <div className="space-y-2">
              {materiasDisponibles.map((materia, i) => {
                const isSelected = selectedIds.has(materia.id);
                const wouldExceed =
                  !isSelected && totalCreditos + materia.creditos > CREDITOS_MAX;

                return (
                  <motion.button
                    key={materia.id}
                    type="button"
                    onClick={() => !wouldExceed && toggleMateria(materia.id)}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    disabled={wouldExceed}
                    className={`group w-full rounded-xl border p-4 text-left transition-all ${
                      isSelected
                        ? "border-accent bg-accent/5"
                        : wouldExceed
                          ? "border-border/50 bg-secondary/30 opacity-50 cursor-not-allowed"
                          : "border-border bg-background hover:border-accent/20"
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      {/* Checkbox */}
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all ${
                          isSelected
                            ? "border-accent bg-accent"
                            : "border-muted-foreground/30"
                        }`}
                      >
                        {isSelected && (
                          <Check className="h-3 w-3 text-accent-foreground" />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-muted-foreground">
                            {materia.clave}
                          </span>
                          <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
                            {materia.creditos} cr
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-semibold text-foreground">
                          {materia.nombre}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <BookOpen className="h-3 w-3" />
                            {materia.profesor}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {materia.horario}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {materia.salon}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3 w-3" />
                            {materia.cupo}/{materia.cupoMax}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            {/* Next button */}
            <div className="flex justify-end pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                disabled={selectedIds.size === 0}
                className="flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Continuar
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 2: Review */}
        {currentStep === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="rounded-xl border border-border bg-background p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Resumen de Inscripcion
              </h3>

              <div className="mt-4 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Clave
                      </th>
                      <th className="pb-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Materia
                      </th>
                      <th className="hidden pb-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground sm:table-cell">
                        Horario
                      </th>
                      <th className="pb-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Creditos
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selectedMaterias.map((m) => (
                      <tr
                        key={m.id}
                        className="border-b border-border/30"
                      >
                        <td className="py-3 font-mono text-xs text-muted-foreground">
                          {m.clave}
                        </td>
                        <td className="py-3">
                          <p className="text-sm font-medium text-foreground">
                            {m.nombre}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {m.profesor}
                          </p>
                        </td>
                        <td className="hidden py-3 text-xs text-muted-foreground sm:table-cell">
                          {m.horario}
                        </td>
                        <td className="py-3 text-center text-sm font-bold text-foreground">
                          {m.creditos}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-border">
                      <td
                        colSpan={3}
                        className="py-3 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        Total Creditos
                      </td>
                      <td className="py-3 text-center text-lg font-bold text-accent">
                        {totalCreditos}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between pt-4">
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className="flex items-center gap-2 rounded-xl border border-border bg-transparent px-5 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-accent/30 hover:text-foreground"
              >
                <ArrowLeft className="h-4 w-4" />
                Regresar
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                disabled={isConfirming}
                className="flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110 disabled:opacity-50"
              >
                {isConfirming ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                    >
                      <Clock className="h-4 w-4" />
                    </motion.div>
                    Confirmando...
                  </>
                ) : (
                  <>
                    Confirmar Inscripcion
                    <CheckCircle className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Confirmation */}
        {currentStep === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center py-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="flex h-20 w-20 items-center justify-center rounded-full bg-accent/10"
            >
              <CheckCircle className="h-10 w-10 text-accent" />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-2xl font-bold text-foreground"
            >
              Inscripcion Exitosa
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-2 max-w-md text-sm text-muted-foreground"
            >
              Tu inscripcion ha sido registrada correctamente. Se han inscrito{" "}
              {selectedMaterias.length} materias con un total de {totalCreditos}{" "}
              creditos.
            </motion.p>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="mt-8 w-full max-w-md rounded-xl border border-border bg-background p-4 text-left"
            >
              {selectedMaterias.map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between border-b border-border/30 py-2 last:border-0"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {m.nombre}
                    </p>
                    <p className="text-xs text-muted-foreground">{m.horario}</p>
                  </div>
                  <span className="text-xs font-medium text-accent">
                    {m.creditos} cr
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-6 flex gap-3"
            >
              <button
                type="button"
                className="flex items-center gap-2 rounded-xl border border-border bg-transparent px-5 py-3 text-sm font-medium text-muted-foreground transition-all hover:border-accent/30 hover:text-foreground"
              >
                <Download className="h-4 w-4" />
                Descargar Comprobante
              </button>
              <button
                type="button"
                onClick={() => {
                  setCurrentStep(1);
                  setSelectedIds(new Set());
                }}
                className="rounded-xl bg-secondary px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-secondary/80"
              >
                Nueva Inscripcion
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
