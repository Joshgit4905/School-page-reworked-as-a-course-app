"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  MapPin,
  Calendar,
  Building2,
  DollarSign,
  X,
  ExternalLink,
  Filter,
} from "lucide-react";
import { bolsaTrabajoData, type OfertaTrabajo } from "@/lib/mock-data";

const tipoStyles: Record<string, string> = {
  Empleo: "bg-accent/10 text-accent border-accent/20",
  Practicas: "bg-secondary text-foreground border-border",
  "Servicio Social": "bg-muted text-muted-foreground border-muted-foreground/20",
};

const areas = [...new Set(bolsaTrabajoData.map((o) => o.area))];
const tipos = ["Empleo", "Practicas", "Servicio Social"] as const;

export default function BolsaTrabajoPage() {
  const [search, setSearch] = useState("");
  const [filterTipo, setFilterTipo] = useState<string>("");
  const [filterArea, setFilterArea] = useState<string>("");
  const [selectedOferta, setSelectedOferta] = useState<OfertaTrabajo | null>(null);

  const filtered = useMemo(() => {
    return bolsaTrabajoData.filter((o) => {
      const matchSearch =
        !search ||
        o.titulo.toLowerCase().includes(search.toLowerCase()) ||
        o.empresa.toLowerCase().includes(search.toLowerCase());
      const matchTipo = !filterTipo || o.tipo === filterTipo;
      const matchArea = !filterArea || o.area === filterArea;
      return matchSearch && matchTipo && matchArea;
    });
  }, [search, filterTipo, filterArea]);

  const hasFilters = search || filterTipo || filterArea;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Bolsa de Trabajo</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Encuentra oportunidades de empleo, practicas y servicio social.
        </p>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por titulo o empresa..."
            className="w-full rounded-xl border border-border bg-background py-3 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
          />
        </div>

        {/* Filter chips */}
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-muted-foreground" />

          {/* Tipo filters */}
          {tipos.map((tipo) => (
            <button
              key={tipo}
              type="button"
              onClick={() => setFilterTipo(filterTipo === tipo ? "" : tipo)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                filterTipo === tipo
                  ? "bg-accent text-accent-foreground"
                  : "bg-secondary text-muted-foreground hover:text-foreground"
              }`}
            >
              {tipo}
            </button>
          ))}

          <div className="h-4 w-px bg-border" />

          {/* Area select */}
          <select
            value={filterArea}
            onChange={(e) => setFilterArea(e.target.value)}
            className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground transition-all focus:border-accent focus:outline-none"
          >
            <option value="">Todas las areas</option>
            {areas.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilterTipo("");
                setFilterArea("");
              }}
              className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3 w-3" />
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Results count */}
      <p className="text-xs text-muted-foreground">
        {filtered.length} oferta{filtered.length !== 1 ? "s" : ""} encontrada{filtered.length !== 1 ? "s" : ""}
      </p>

      {/* Offers grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${search}-${filterTipo}-${filterArea}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid gap-4 sm:grid-cols-2"
        >
          {filtered.map((oferta, i) => (
            <motion.button
              key={oferta.id}
              type="button"
              onClick={() => setSelectedOferta(oferta)}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="group w-full rounded-xl border border-border bg-background p-5 text-left transition-all hover:border-accent/30 hover:shadow-[0_0_24px_hsl(152_70%_40%/0.06)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                    {oferta.titulo}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Building2 className="h-3 w-3 shrink-0" />
                    {oferta.empresa}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${tipoStyles[oferta.tipo]}`}
                >
                  {oferta.tipo}
                </span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {oferta.ubicacion}
                </span>
                {oferta.salario && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-3 w-3" />
                    {oferta.salario}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {oferta.fechaPublicacion}
                </span>
              </div>

              <p className="mt-3 text-xs text-muted-foreground line-clamp-2">
                {oferta.descripcion}
              </p>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Search className="h-10 w-10 text-muted-foreground/30" />
          <p className="mt-4 text-sm font-medium text-foreground">
            No se encontraron ofertas
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Intenta ajustar tus filtros de busqueda.
          </p>
        </div>
      )}

      {/* Detail modal */}
      <AnimatePresence>
        {selectedOferta && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
              onClick={() => setSelectedOferta(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-border bg-background shadow-2xl"
            >
              {/* Accent top */}
              <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedOferta(null)}
                className="absolute right-4 top-5 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                aria-label="Cerrar"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-6 space-y-5">
                {/* Header */}
                <div>
                  <span
                    className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider ${tipoStyles[selectedOferta.tipo]}`}
                  >
                    {selectedOferta.tipo}
                  </span>
                  <h2 className="mt-3 text-xl font-bold text-foreground">
                    {selectedOferta.titulo}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {selectedOferta.empresa}
                  </p>
                </div>

                {/* Details */}
                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {selectedOferta.ubicacion}
                  </span>
                  {selectedOferta.salario && (
                    <span className="flex items-center gap-1.5">
                      <DollarSign className="h-4 w-4" />
                      {selectedOferta.salario}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Calendar className="h-4 w-4" />
                    {selectedOferta.fechaPublicacion}
                  </span>
                </div>

                <div className="h-px bg-border" />

                {/* Description */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Descripcion
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground">
                    {selectedOferta.descripcion}
                  </p>
                </div>

                {/* Requirements */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Requisitos
                  </h3>
                  <ul className="mt-2 space-y-1.5">
                    {selectedOferta.requisitos.map((req) => (
                      <li
                        key={req}
                        className="flex items-center gap-2 text-sm text-foreground"
                      >
                        <span className="h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Contact */}
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Contacto
                  </h3>
                  <p className="mt-2 text-sm text-accent">{selectedOferta.contacto}</p>
                </div>

                {/* CTA */}
                <button
                  type="button"
                  onClick={() => setSelectedOferta(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent py-3 text-sm font-semibold text-accent-foreground transition-all hover:brightness-110"
                >
                  <ExternalLink className="h-4 w-4" />
                  Aplicar a esta oferta
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
