"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  Calendar,
  Shield,
  Heart,
  Clock,
  Building2,
  FileText,
  Users,
  Activity,
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { alumnoData } from "@/lib/mock-data";
import { UserHero } from "@/components/user-hero";
import { cn } from "@/lib/utils";
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.3 }
  }
};

const item = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
};

function BentoCard({
  title,
  icon: Icon,
  children,
  className,
  delay = 0
}: {
  title: string;
  icon: React.ElementType;
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      variants={item}
      className={cn(
        "relative group overflow-hidden rounded-[2.5rem] border border-border/40 bg-background/40 p-8 backdrop-blur-3xl transition-all duration-500 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5",
        className
      )}
    >
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors" />

      <div className="relative">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-secondary/80 text-accent transition-transform group-hover:scale-110">
            <Icon className="h-5 w-5" />
          </div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-muted-foreground/80">{title}</h2>
        </div>
        {children}
      </div>
    </motion.div>
  );
}

function DataRow({ label, value, icon: Icon }: { label: string; value: string; icon: React.ElementType }) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-border/30 last:border-0 group/row">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-secondary/30 text-muted-foreground group-hover/row:bg-accent/10 group-hover/row:text-accent transition-all">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/60">{label}</p>
        <p className="truncate text-sm font-medium text-foreground tracking-tight">{value}</p>
      </div>
    </div>
  );
}

export default function PerfilPage() {
  const { user } = useAuth();
  const data = user || alumnoData;

  return (
    <div className="mx-auto max-w-7xl space-y-10 pb-20">
      {/* Universal Hero Context */}
      <UserHero user={data} onEdit={() => { }} onExport={() => { }} />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {/* PERSONAL DOSSIER */}
        <BentoCard title="Identidad Personal" icon={User} className="lg:col-span-1 xl:col-span-1">
          <div className="space-y-1">
            <DataRow label="CURP" value={data.curp} icon={FileText} />
            <DataRow label="Nacimiento" value={data.fechaNacimiento} icon={Calendar} />
            <DataRow label="Genero" value={data.genero} icon={Users} />
            <DataRow label="Estado Civil" value={data.estadoCivil} icon={Heart} />
            <DataRow label="NSS" value={data.nss} icon={Shield} />
          </div>
        </BentoCard>

        {/* ACADEMIC CORE */}
        <BentoCard title="Vida Universitaria" icon={GraduationCap} className="lg:col-span-2 xl:col-span-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1">
            <DataRow label="Modalidad" value={data.modalidad} icon={Building2} />
            <DataRow label="Turno" value={data.turno} icon={Clock} />
            <DataRow label="Generacion" value={data.generacion} icon={Calendar} />
            <DataRow label="Ingreso" value={data.fechaIngreso} icon={Calendar} />
            <div className="sm:col-span-2 mt-4 p-5 rounded-3xl bg-accent/5 border border-accent/10">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-accent/20 flex items-center justify-center text-accent">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-accent/60">Tutor Academico</p>
                  <p className="text-base font-bold text-foreground">{data.tutor}</p>
                  <p className="text-xs text-muted-foreground">{data.emailTutor}</p>
                </div>
              </div>
            </div>
          </div>
        </BentoCard>

        {/* CONTACT LAYER */}
        <BentoCard title="Comunicacion" icon={Phone} className="xl:col-span-1">
          <div className="space-y-1">
            <DataRow label="Email Institucional" value={data.email} icon={Mail} />
            <DataRow label="Telefono Celular" value={data.celular} icon={Phone} />
            <DataRow label="Telefono Local" value={data.telefono} icon={Phone} />
          </div>
          <div className="mt-8 pt-6 border-t border-border/30">
            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mb-4 flex items-center gap-2">
              <MapPin className="h-3 w-3" /> Residencia
            </p>
            <p className="text-sm font-medium leading-relaxed text-foreground/80">
              {data.direccion}<br />
              {data.colonia}, {data.ciudad}<br />
              {data.estado}, CP {data.codigoPostal}
            </p>
          </div>
        </BentoCard>

        {/* HEALTH & SAFETY (ALERT STYLE) */}
        <BentoCard title="Emergencia y Salud" icon={Shield} className="md:col-span-2 lg:col-span-3 xl:col-span-4 bg-accent/[0.02] border-accent/20">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-1 flex items-center gap-6 p-6 rounded-[2rem] bg-background/60 border border-border/40 shadow-inner">
              <div className="h-16 w-16 rounded-[1.25rem] bg-accent/10 flex items-center justify-center text-accent">
                <Activity className="h-8 w-8" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Tipo de Sangre</p>
                <p className="text-3xl font-black text-foreground">{data.grupoSanguineo}</p>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-[2rem] bg-background/40 border border-border/40 transition-colors hover:border-accent/20">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Contacto de Auxilio</p>
                <p className="text-xl font-bold text-foreground mt-1">{data.contactoEmergencia}</p>
                <p className="text-sm font-medium text-accent mt-1 flex items-center gap-2">
                  <Phone className="h-4 w-4" /> {data.telefonoEmergencia}
                </p>
              </div>
              <div className="p-6 rounded-[2rem] bg-accent/10 border border-accent/20 flex flex-col justify-center">
                <p className="text-xs font-bold text-accent italic">"La seguridad es prioridad en nuestro campus universitario."</p>
              </div>
            </div>
          </div>
        </BentoCard>
      </motion.div>
    </div>
  );
}
