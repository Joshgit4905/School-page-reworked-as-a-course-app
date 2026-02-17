"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const footerLinks = {
  Plataforma: [
    { label: "Proyecta Lite", href: "#" },
    { label: "Bolsa de Trabajo", href: "#" },
    { label: "Acceso Empresas", href: "#" },
    { label: "Recuperar Clave", href: "#" },
  ],
  Aspirantes: [
    { label: "Ingenierias", href: "#" },
    { label: "Maestrias", href: "#" },
    { label: "Requisitos", href: "#" },
    { label: "Proceso de Admision", href: "#" },
  ],
  Recursos: [
    { label: "Pagina UTCH", href: "https://www.utch.edu.mx" },
    { label: "Correo Institucional", href: "#" },
    { label: "Moodle", href: "#" },
    { label: "Aviso de Privacidad", href: "#" },
  ],
};

export function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <footer
      id="contacto"
      ref={ref}
      className="relative border-t border-white/5 bg-background/50 backdrop-blur-3xl px-6 py-20 text-foreground"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid gap-12 lg:grid-cols-4"
        >
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent">
                <span className="text-sm font-bold text-accent-foreground">P</span>
              </div>
              <div>
                <p className="text-base font-bold text-white">
                  Proyecta
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-white/50">
                  UTCH
                </p>
              </div>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-white/50">
              Plataforma integral de servicios academicos de la Universidad
              Tecnologica de Chihuahua.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-widest text-white/40">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-accent"
                    >
                      {link.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-primary-foreground/10 pt-8 sm:flex-row"
        >
          <p className="text-xs text-white/40">
            UTCH {new Date().getFullYear()} Todos los derechos reservados
          </p>
          <div className="flex items-center gap-1">
            <span className="text-xs text-white/30">Hecho con</span>
            <span className="mx-1 inline-block h-1.5 w-1.5 rounded-full bg-accent animate-pulse-glow" />
            <span className="text-xs text-white/30">
              por la comunidad UTCH
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
