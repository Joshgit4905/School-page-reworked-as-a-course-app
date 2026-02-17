"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  Globe,
  Mail,
  BookOpen,
  Shield,
  GraduationCap,
  FileText,
  ArrowUpRight,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const externalLinks = [
  {
    title: "Pagina Oficial UTCH",
    description: "Portal institucional con informacion academica y administrativa",
    icon: Globe,
    href: "https://www.utch.edu.mx",
  },
  {
    title: "Correo Institucional",
    description: "Accede a tu bandeja de correo electronico universitario",
    icon: Mail,
    href: "#",
  },
  {
    title: "Moodle UTCH",
    description: "Plataforma de aprendizaje virtual con cursos y recursos",
    icon: BookOpen,
    href: "#",
  },
  {
    title: "Aviso de Privacidad",
    description: "Conoce como protegemos tu informacion personal",
    icon: Shield,
    href: "#",
  },
];

const aspiranteCards = [
  {
    title: "Aspirantes Ingenierias",
    description:
      "Registrate como aspirante a los programas de ingenieria. Inicia tu proceso de admision aqui.",
    icon: GraduationCap,
  },
  {
    title: "Aspirantes Maestrias",
    description:
      "Accede al registro para programas de posgrado y lleva tu carrera profesional al siguiente nivel.",
    icon: FileText,
  },
];

function ExternalLinkCard({
  link,
  index,
}: {
  link: { title: string; description: string; icon: LucideIcon; href: string };
  index: number;
}) {
  const ref = useRef(null);
  const cardInView = useInView(ref, { once: true, margin: "-30px" });
  const Icon = link.icon;

  return (
    <motion.a
      ref={ref}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col rounded-xl border border-border bg-background p-6 transition-all duration-300 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
    >
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-muted-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-110">
        <Icon className="h-4 w-4" />
      </div>
      <h3 className="mb-1 text-sm font-semibold text-foreground">
        {link.title}
      </h3>
      <p className="mb-4 flex-1 text-xs text-muted-foreground leading-relaxed">
        {link.description}
      </p>
      <div className="flex items-center gap-1 text-[10px] font-medium uppercase tracking-widest text-muted-foreground transition-colors group-hover:text-accent">
        Visitar
        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
    </motion.a>
  );
}

function AspiranteCard({
  card,
  index,
}: {
  card: { title: string; description: string; icon: LucideIcon };
  index: number;
}) {
  const ref = useRef(null);
  const cardInView = useInView(ref, { once: true, margin: "-30px" });
  const Icon = card.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={cardInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.5,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/5 bg-white/5 backdrop-blur-2xl p-8 transition-all duration-500 hover:border-accent/30 sm:p-10"
    >
      <div className="absolute inset-0 bg-accent/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/20 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground group-hover:scale-105 shadow-inner">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-3 text-xl font-black text-foreground">
          {card.title}
        </h3>
        <p className="mb-8 max-w-sm text-sm text-muted-foreground font-medium leading-relaxed">
          {card.description}
        </p>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-xl bg-accent/20 px-8 py-3.5 text-sm font-black text-accent transition-all duration-300 hover:bg-accent hover:text-accent-foreground hover:shadow-lg hover:shadow-accent/20 active:scale-95"
        >
          Registrarme
          <ArrowUpRight className="h-4 w-4" />
        </button>
      </div>
    </motion.div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      id="servicios"
      className="relative bg-secondary/50 px-6 py-32"
      ref={sectionRef}
    >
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
              Servicios Externos
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
            Recursos y accesos
            <br />
            complementarios
          </h2>
        </motion.div>

        {/* External Links */}
        <div className="mb-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {externalLinks.map((link, i) => (
            <ExternalLinkCard key={link.title} link={link} index={i} />
          ))}
        </div>

        {/* Aspirantes Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-px w-8 bg-accent" />
            <span className="text-xs font-medium uppercase tracking-widest text-accent">
              Registro de Aspirantes
            </span>
          </div>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-2">
          {aspiranteCards.map((card, i) => (
            <AspiranteCard key={card.title} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
