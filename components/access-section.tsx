"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Zap,
  Briefcase,
  Building2,
  KeyRound,
  ArrowUpRight,
} from "lucide-react";

const accessCards = [
  {
    title: "Proyecta Lite",
    description:
      "Acceso rapido a tus calificaciones, horarios y tramites academicos en una interfaz simplificada.",
    icon: Zap,
    featured: true,
  },
  {
    title: "Bolsa de Trabajo",
    description:
      "Encuentra oportunidades laborales y practicas profesionales exclusivas para alumnos UTCH.",
    icon: Briefcase,
    featured: false,
  },
  {
    title: "Acceso Empresas",
    description:
      "Portal dedicado para empresas que buscan talento universitario y colaboraciones academicas.",
    icon: Building2,
    featured: false,
  },
  {
    title: "Recuperar Clave",
    description:
      "Restablece tu contrasena de forma segura y recupera el acceso a tu cuenta institucional.",
    icon: KeyRound,
    featured: false,
  },
];

function AccessCard({
  card,
  index,
}: {
  card: (typeof accessCards)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative cursor-pointer overflow-hidden rounded-3xl border transition-all duration-500 ${card.featured
        ? "border-accent/30 bg-accent/5 backdrop-blur-2xl md:col-span-2"
        : "border-white/5 bg-white/5 backdrop-blur-xl hover:border-accent/20"
        }`}
    >
      {/* Hover glow effect */}
      <div
        className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${card.featured
          ? "bg-gradient-to-br from-accent/10 via-transparent to-transparent"
          : "bg-gradient-to-br from-accent/5 via-transparent to-transparent"
          }`}
      />

      <div className="relative flex flex-col justify-between p-8 sm:p-10">
        <div>
          {/* Icon */}
          <div
            className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${card.featured
              ? "bg-accent text-accent-foreground"
              : "bg-secondary text-foreground group-hover:bg-accent group-hover:text-accent-foreground"
              }`}
          >
            <card.icon className="h-5 w-5" />
          </div>

          {/* Content */}
          <h3
            className={`mb-3 text-xl font-bold ${card.featured ? "text-white" : "text-foreground"
              }`}
          >
            {card.title}
          </h3>
          <p
            className={`max-w-md text-sm leading-relaxed ${card.featured
              ? "text-white/70"
              : "text-muted-foreground"
              }`}
          >
            {card.description}
          </p>
        </div>

        {/* Arrow */}
        <div className="mt-8 flex items-center gap-2">
          <span
            className={`text-xs font-medium uppercase tracking-widest ${card.featured
              ? "text-accent"
              : "text-muted-foreground group-hover:text-accent"
              } transition-colors`}
          >
            Acceder
          </span>
          <ArrowUpRight
            className={`h-4 w-4 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${card.featured
              ? "text-accent"
              : "text-muted-foreground group-hover:text-accent"
              }`}
          />
        </div>
      </div>

      {/* Bottom accent line */}
      <div
        className={`h-px w-0 transition-all duration-500 group-hover:w-full ${card.featured ? "bg-accent/40" : "bg-accent/30"
          }`}
      />
    </motion.div>
  );
}

export function AccessSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="accesos" className="relative px-6 py-32" ref={sectionRef}>
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="text-xs font-medium uppercase tracking-widest text-accent">
              Accesos Proyecta
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Todo lo que necesitas,
            <br />
            al alcance de un clic
          </h2>
          <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
            Explora los servicios principales de la plataforma Proyecta y
            accede a las herramientas que impulsan tu experiencia universitaria.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          {accessCards.map((card, i) => (
            <AccessCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
