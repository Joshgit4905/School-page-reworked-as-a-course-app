"use client";

import React from "react";
import { motion } from "framer-motion";
import {
    ArrowLeft,
    User,
    GraduationCap,
    Settings,
    Mail,
    Phone,
    MapPin,
    BadgeCheck,
    Building2,
    Clock,
    IdCard,
    Calendar,
    Shield,
    FileText,
    Users,
    Briefcase,
    Contact,
    Fingerprint,
    Download
} from "lucide-react";
import Link from "next/link";
import { alumnoData } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const item = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

function PremiumBentoCard({
    title,
    icon: Icon,
    children,
    className,
    glowColor = "accent"
}: {
    title: string;
    icon: React.ElementType;
    children: React.ReactNode;
    className?: string;
    glowColor?: string;
}) {
    return (
        <motion.div
            variants={item}
            className={cn(
                "relative group overflow-hidden rounded-[2.5rem] border border-white/5 bg-background/40 p-8 backdrop-blur-3xl transition-all duration-500 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5",
                className
            )}
        >
            <div className={cn(
                "absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl transition-colors opacity-10 group-hover:opacity-20",
                glowColor === "accent" ? "bg-accent" : "bg-blue-500"
            )} />

            <div className="relative">
                <div className="mb-8 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary/50 text-accent transition-all group-hover:scale-110 group-hover:shadow-[0_0_20px_rgba(142,213,127,0.3)]">
                        <Icon className="h-6 w-6" />
                    </div>
                    <div>
                        <h2 className="text-xs font-black uppercase tracking-[0.25em] text-muted-foreground/50">{title}</h2>
                        <div className="h-1 w-8 rounded-full bg-accent/30 mt-1 transition-all group-hover:w-12 group-hover:bg-accent" />
                    </div>
                </div>
                {children}
            </div>
        </motion.div>
    );
}

function DataDossierRow({ label, value, icon: Icon }: { label: string; value: string; icon?: React.ElementType }) {
    return (
        <div className="flex items-center gap-4 py-4 border-b border-white/5 last:border-0 group/row">
            {Icon && (
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary/30 text-muted-foreground group-hover/row:bg-accent/10 group-hover/row:text-accent transition-all">
                    <Icon className="h-4.5 w-4.5" />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <p className="text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground/40">{label}</p>
                <p className="truncate text-base font-bold text-foreground tracking-tight mt-0.5">{value}</p>
            </div>
        </div>
    );
}

export default function ExpedientePage() {
    const data = alumnoData;

    return (
        <div className="relative min-h-screen bg-[#050505] selection:bg-accent/30 selection:text-white">
            {/* Dynamic Background Ambiance */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden h-full w-full">
                <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-accent/5 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute top-[20%] -right-[5%] w-[30%] h-[30%] bg-blue-500/5 blur-[120px] rounded-full animate-pulse [animation-delay:2s]" />
                <div className="absolute -bottom-[10%] left-[20%] w-[50%] h-[30%] bg-accent/3 blur-[120px] rounded-full animate-pulse [animation-delay:4s]" />
            </div>

            <div className="relative mx-auto max-w-7xl pb-20 px-6 pt-12">
                {/* Header - Premium Navigation */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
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
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-accent/80">Gestión Académica</p>
                            </div>
                            <h1 className="text-5xl font-black tracking-tighter text-white sm:text-6xl">
                                Expediente <span className="text-white/20 font-light">Digital</span>
                            </h1>
                        </div>
                    </div>

                    <div className="hidden lg:flex items-center gap-4 p-4 rounded-3xl bg-secondary/20 border border-white/5 backdrop-blur-xl">
                        <div className="p-3 bg-accent/10 rounded-2xl text-accent">
                            <BadgeCheck className="h-6 w-6" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Estatus Oficial</p>
                            <p className="text-sm font-bold text-foreground">Expediente Verificado 2026</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 gap-8 lg:grid-cols-12"
                >
                    {/* DOSSIER IDENTIDAD (LEFT) */}
                    <div className="lg:col-span-4 space-y-8">
                        <PremiumBentoCard title="Perfil de Identidad" icon={Contact}>
                            <div className="space-y-6">
                                <div className="relative group/photo mx-auto mb-8">
                                    <div className="w-full aspect-[4/5] rounded-[2.5rem] bg-secondary/30 border-2 border-dashed border-white/10 flex items-center justify-center overflow-hidden transition-all group-hover/photo:border-accent/40 group-hover/photo:bg-secondary/40">
                                        <User className="h-20 w-20 text-white/5 transition-all group-hover/photo:scale-110 group-hover/photo:text-accent/20" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity" />
                                        <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover/photo:translate-y-0 opacity-0 group-hover/photo:opacity-100 transition-all">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-accent text-center">Biometría Registrada</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-1">
                                    <DataDossierRow label="Nombre Completo" value={data.nombre} />
                                    <DataDossierRow label="Apellido Paterno" value={data.apellidos.split(' ')[0]} />
                                    <DataDossierRow label="Apellido Materno" value={data.apellidos.split(' ')[1] || "—"} />
                                    <DataDossierRow label="CURP Nacional" value={data.curp} icon={Fingerprint} />
                                </div>
                            </div>
                        </PremiumBentoCard>

                        <PremiumBentoCard title="Otros Datos" icon={Settings} glowColor="blue">
                            <div className="space-y-2">
                                <DataDossierRow label="Email Institucional" value={data.email} icon={Mail} />
                                <DataDossierRow label="Teléfono Fijo" value={data.telefono} icon={Phone} />
                                <DataDossierRow label="Línea Celular" value={data.celular} icon={Phone} />
                            </div>
                        </PremiumBentoCard>
                    </div>

                    {/* ACADEMIC CORE (RIGHT) */}
                    <div className="lg:col-span-8 space-y-8">
                        <PremiumBentoCard title="Historial y Estatus Escolar" icon={GraduationCap} className="h-full">
                            <div className="flex flex-col md:flex-row gap-8">
                                {/* Vertical Side Accent (Period) */}
                                <div className="hidden md:flex flex-col items-center justify-center p-3 rounded-2xl bg-accent text-accent-foreground border border-white/20 shadow-[0_0_20px_rgba(142,213,127,0.3)]">
                                    <p className="text-[10px] font-black uppercase tracking-[0.3em] [writing-mode:vertical-lr] rotate-180 py-2">
                                        Periodo Actual: 77 • Ene - Abr 26
                                    </p>
                                </div>

                                <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                                    <DataDossierRow label="Matrícula" value={data.matricula} icon={IdCard} />
                                    <DataDossierRow label="Situación Académica" value={data.estatus} icon={BadgeCheck} />
                                    <div className="md:hidden">
                                        <DataDossierRow label="Periodo Actual" value="ENERO-ABRIL 2026" icon={Calendar} />
                                    </div>
                                    <DataDossierRow label="Unidad Académica" value="BIS (Bilingüe)" icon={Building2} />
                                    <div className="md:col-span-2">
                                        <DataDossierRow label="Programa Educativo" value={data.carrera} icon={FileText} />
                                    </div>
                                    <DataDossierRow label="Grado / Cuatrimestre" value={`${data.cuatrimestre}° Cuatrimestre`} icon={Clock} />
                                    <DataDossierRow label="Referencia de Grupo" value="IDGSBIS72N" icon={Users} />
                                    <DataDossierRow label="Turno" value={data.turno} icon={Clock} />
                                    <DataDossierRow label="Plan de Estudios" value="INGENIERÍA 2021" icon={Briefcase} />

                                    {/* TUTOR HIGHLIGHT */}
                                    <div className="md:col-span-2 mt-8 p-8 rounded-[2rem] bg-accent/5 border border-accent/20 group/tutor hover:bg-accent/10 transition-colors">
                                        <div className="flex flex-col sm:flex-row items-center gap-6">
                                            <div className="h-16 w-16 rounded-2xl bg-accent text-accent-foreground flex items-center justify-center shadow-[0_0_20px_rgba(142,213,127,0.4)] transition-transform group-hover/tutor:scale-110">
                                                <User className="h-8 w-8" />
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                                                    <p className="text-[10px] font-black uppercase tracking-[0.25em] text-accent/80">Asesor de Expediente</p>
                                                </div>
                                                <p className="text-xl font-black text-foreground">{data.tutor}</p>
                                                <p className="text-sm font-medium text-muted-foreground/80">{data.emailTutor}</p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* DOMICILIO DATA */}
                                    <div className="md:col-span-2 mt-8 p-8 rounded-[2rem] bg-secondary/20 border border-white/5 hover:border-white/10 transition-colors">
                                        <div className="flex items-center gap-4 mb-6">
                                            <div className="h-10 w-10 rounded-xl bg-white/5 flex items-center justify-center text-muted-foreground">
                                                <MapPin className="h-5 w-5" />
                                            </div>
                                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/40">Residencia Registrada</p>
                                        </div>
                                        <div className="space-y-1">
                                            <p className="text-lg font-bold text-foreground">{data.direccion}</p>
                                            <p className="text-base text-muted-foreground font-medium">{data.colonia}</p>
                                            <p className="text-sm text-accent font-black tracking-widest uppercase mt-2">C.P. {data.codigoPostal} • CHIHUAHUA, CHIH</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </PremiumBentoCard>
                    </div>
                </motion.div>

                {/* ACCIONES SECTION (BOTTOM) */}
                <motion.div variants={item} className="mt-12">
                    <PremiumBentoCard title="Acciones y Seguimiento" icon={Briefcase} className="h-full">
                        <AccionesSection />
                    </PremiumBentoCard>
                </motion.div>
            </div>
        </div>
    );
}

function AccionesSection() {
    const [activeTab, setActiveTab] = React.useState("Asistencias");

    const tabs = [
        { id: "Calificaciones", label: "Calificaciones", icon: FileText },
        { id: "Asistencias", label: "Asistencias", icon: Users },
        { id: "Estadias", label: "Informe de Estadías", icon: BadgeCheck },
        { id: "Boletas", label: "Boletas", icon: GraduationCap },
    ];

    return (
        <div className="space-y-8">
            {/* Premium Tab Controller */}
            <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-secondary/20 border border-white/5 backdrop-blur-md">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "flex items-center gap-2 px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all",
                            activeTab === tab.id
                                ? "bg-accent text-accent-foreground shadow-lg shadow-accent/20"
                                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
                        )}
                    >
                        <tab.icon className="h-4 w-4" />
                        {tab.label}
                    </button>
                ))}
            </div>

            {activeTab === "Asistencias" && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                >
                    {/* Legend Cluster - Absenteeism focus */}
                    <div className="flex flex-col gap-4 p-6 rounded-[2rem] bg-background/60 border border-white/5">
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3 min-w-[140px]">
                                <div className="h-4 w-12 rounded-md bg-accent" />
                                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/40">Descripción</span>
                            </div>
                            <p className="text-xs font-medium text-foreground/80">Faltas menores a 10%</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3 min-w-[140px]">
                                <div className="h-4 w-12 rounded-md bg-orange-500" />
                            </div>
                            <p className="text-xs font-medium text-foreground/80">Faltas igual o superiores a 10% y menores o igual a 20%</p>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="flex items-center gap-3 min-w-[140px]">
                                <div className="h-4 w-12 rounded-md bg-red-500" />
                            </div>
                            <p className="text-xs font-medium text-foreground/80">Faltas superiores a 20%</p>
                        </div>
                        <p className="text-[10px] italic text-red-500/80 font-bold mt-2">*Cada 3 retardos sumarán una falta en la materia</p>
                    </div>

                    {/* Period Highlight Bar */}
                    <div className="relative overflow-hidden p-6 rounded-[1.5rem] bg-accent/10 border border-accent/20 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_25%,rgba(255,255,255,0.2)_50%,transparent_50%,transparent_75%,rgba(255,255,255,0.2)_75%,rgba(255,255,255,0.2))] bg-[length:20px_20px]" />
                        <div className="relative flex items-center gap-4">
                            <span className="px-3 py-1 rounded-full bg-accent/20 text-accent font-black text-[10px] uppercase tracking-tighter">Periodo Actual</span>
                            <p className="text-sm font-bold text-foreground">ENERO-ABRIL 2026</p>
                        </div>
                        <div className="relative flex items-center gap-2">
                            <span className="text-xs font-black uppercase tracking-widest text-accent/60">Asistencias Totales</span>
                            <span className="text-2xl font-black text-accent tracking-tighter">98%</span>
                        </div>
                    </div>

                    {/* High-Fidelity Absenteeism Table */}
                    <div className="overflow-x-auto rounded-[2rem] border border-white/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-secondary/30 backdrop-blur-md">
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Materia</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Profesor</th>
                                    <th className="px-4 py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60"># Faltas para Reprobar</th>
                                    <th className="px-4 py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Asistencias</th>
                                    <th className="px-4 py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Faltas</th>
                                    <th className="px-4 py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Retardo</th>
                                    <th className="px-6 py-4 text-center bg-accent/5 text-[10px] font-black uppercase tracking-[0.2em] text-accent">Total Faltas</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 bg-background/40">
                                {[
                                    { materia: "MATEMÁTICAS PARA INGENIERÍA I", profesor: "DR. IVÁN JALIL ANTÓN CARREÑO MÁRQUEZ", max: 11, asist: 16, faltas: 0, retardos: 0, total: 0, color: "bg-accent" },
                                    { materia: "METODOLOGÍAS PARA EL DESARROLLO DE PROYECTOS", profesor: "ING. MARTÍN DANIEL MELÉNDEZ DOMÍNGUEZ", max: 8, asist: 6, faltas: 0, retardos: 0, total: 0, color: "bg-accent" },
                                    { materia: "ARQUITECTURAS DE SOFTWARE", profesor: "ING. ROBERTO AGUIRRE RODRÍGUEZ", max: 14, asist: 6, faltas: 3, retardos: 0, total: 3, color: "bg-accent" },
                                    { materia: "EXPERIENCIA DE USUARIO", profesor: "ING. MIGUEL ANGEL GUTIERREZ BACA", max: 8, asist: 0, faltas: 0, retardos: 0, total: 0, color: "bg-accent" },
                                    { materia: "SEGURIDAD INFORMÁTICA", profesor: "ING. MIGUEL ANGEL GUTIERREZ BACA", max: 8, asist: 11, faltas: 0, retardos: 0, total: 0, color: "bg-accent" }
                                ].map((row, i) => (
                                    <tr key={i} className="group/row hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-5">
                                            <p className="text-[13px] font-bold text-foreground group-hover/row:text-accent transition-colors">{row.materia}</p>
                                        </td>
                                        <td className="px-6 py-5">
                                            <p className="text-[11px] font-medium text-muted-foreground/80">{row.profesor}</p>
                                        </td>
                                        <td className="px-4 py-5 text-center font-bold text-foreground">{row.max}</td>
                                        <td className="px-4 py-5 text-center text-muted-foreground">{row.asist}</td>
                                        <td className="px-4 py-5 text-center text-muted-foreground">{row.faltas}</td>
                                        <td className="px-4 py-5 text-center text-muted-foreground">{row.retardos}</td>
                                        <td className={cn("px-6 py-5 text-center font-black text-accent-foreground shadow-inner", row.color)}>
                                            {row.total}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {activeTab === "Calificaciones" && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    {/* Current Period Highlight */}
                    <div className="relative overflow-hidden p-6 rounded-[1.5rem] bg-accent/10 border border-accent/20 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(45deg,rgba(255,255,255,0.2)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.2)_50%,rgba(255,255,255,0.2)_75%,transparent_75%,transparent)] bg-[length:40px_40px]" />
                        <div className="relative flex items-center gap-4">
                            <span className="px-3 py-1 rounded-full bg-accent/20 text-accent font-black text-[10px] uppercase tracking-tighter">Periodo Actual</span>
                            <p className="text-sm font-bold text-foreground">ENERO-ABRIL 2026 • IDGSBIS72N • Séptimo</p>
                        </div>
                        <div className="relative flex items-center gap-2">
                            <span className="text-xs font-black uppercase tracking-widest text-accent/60">Promedio</span>
                            <span className="text-2xl font-black text-accent tracking-tighter">6.0</span>
                        </div>
                    </div>

                    {/* Current Grades Table */}
                    <div className="overflow-x-auto rounded-[2rem] border border-white/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-secondary/30 backdrop-blur-md">
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Materia</th>
                                    <th className="px-6 py-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Profesor</th>
                                    {["U1", "U2", "U3", "U4"].map(u => (
                                        <th key={u} className="px-4 py-4 text-center text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">{u}</th>
                                    ))}
                                    <th className="px-6 py-4 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Promedio</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 bg-background/40">
                                {[
                                    { materia: "MATEMÁTICAS PARA INGENIERÍA I", profesor: "DR. IVÁN JALIL ANTÓN CARREÑO MÁRQUEZ", units: ["X", "X", "X", "X"], avg: "--" },
                                    { materia: "METODOLOGÍAS PARA EL DESARROLLO DE PROYECTOS", profesor: "ING. MARTÍN DANIEL MELÉNDEZ DOMÍNGUEZ", units: ["X", "X", "X", "-"], avg: "--" },
                                    { materia: "ARQUITECTURAS DE SOFTWARE", profesor: "ING. ROBERTO AGUIRRE RODRÍGUEZ", units: ["X", "X", "X", "-"], avg: "--" },
                                    { materia: "EXPERIENCIA DE USUARIO", profesor: "ING MIGUEL ANGEL GUTIERREZ BACA", units: ["X", "X", "X", "-"], avg: "--" },
                                    { materia: "SEGURIDAD INFORMÁTICA", profesor: "ING MIGUEL ANGEL GUTIERREZ BACA", units: ["X", "X", "X", "-"], avg: "--" },
                                    { materia: "INGLÉS VI", profesor: "M.E.S. ANTONIO CARRILLO VENEGAS", units: ["X", "X", "-", "-"], avg: "--" },
                                    { materia: "ADMINISTRACIÓN DEL TIEMPO", profesor: "ING MIGUEL ANGEL GUTIERREZ BACA", units: ["X", "X", "-", "-"], avg: "--" }
                                ].map((row, i) => (
                                    <tr key={i} className="group/row hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4">
                                            <p className="text-[13px] font-bold text-foreground group-hover/row:text-accent transition-colors">{row.materia}</p>
                                        </td>
                                        <td className="px-6 py-4">
                                            <p className="text-[11px] font-medium text-muted-foreground/80">{row.profesor}</p>
                                        </td>
                                        {row.units.map((u, idx) => (
                                            <td key={idx} className="px-4 py-4 text-center">
                                                <span className={cn("text-sm font-black transition-colors", u === "X" ? "text-accent" : "text-muted-foreground/20")}>
                                                    {u}
                                                </span>
                                            </td>
                                        ))}
                                        <td className="px-6 py-4 text-right font-mono text-sm text-foreground/40">{row.avg}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Historical Records */}
                    <div className="space-y-3">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="h-px flex-1 bg-white/5" />
                            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">Historial de Periodos</p>
                            <div className="h-px flex-1 bg-white/5" />
                        </div>
                        {[
                            { period: "SEPTIEMBRE-DICIEMBRE 2025", group: "TIDBIS62M", grade: "Sexto", avg: null },
                            { period: "MAYO-AGOSTO 2025", group: "TIDBIS52M", grade: "Quinto", avg: "9" },
                            { period: "ENERO-ABRIL 2025", group: "TIDBIS42M", grade: "Cuarto", avg: "10" },
                            { period: "SEPTIEMBRE-DICIEMBRE 2024", group: "TIDBIS32M", grade: "Tercero", avg: "10" },
                            { period: "MAYO-AGOSTO 2024", group: "TIDBIS22M", grade: "Segundo", avg: "9" }
                        ].map((p, idx) => (
                            <div key={idx} className="group/hist flex items-center justify-between p-5 rounded-2xl bg-secondary/10 border border-white/5 hover:border-white/10 hover:bg-secondary/20 transition-all cursor-pointer">
                                <div className="space-y-1">
                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground/60 transition-colors group-hover/hist:text-accent">Periodo: {p.period}</p>
                                    <p className="text-sm font-bold text-foreground/80">Grupo: {p.group} • Grado: {p.grade}</p>
                                </div>
                                {p.avg && (
                                    <div className="flex items-center gap-3">
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/40">Promedio</p>
                                        <div className="px-4 py-1.5 rounded-lg bg-accent/20 border border-accent/30">
                                            <span className="text-sm font-black text-accent">{p.avg}</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}

            {activeTab === "Boletas" && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    {/* Period List - Premium Download View */}
                    <div className="overflow-x-auto rounded-[2rem] border border-white/5">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-secondary/30 backdrop-blur-md">
                                    <th className="px-8 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Periodo - Grupo</th>
                                    <th className="px-8 py-5 text-right text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Acciones</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 bg-background/40">
                                {[
                                    "Ene-Abr-26 - IDGSBIS72N",
                                    "Sept-Dic-25 - TIDBIS62M",
                                    "May-Ago-25 - TIDBIS52M",
                                    "Ene-Abr-25 - TIDBIS42M",
                                    "Sept-Dic-24 - TIDBIS32M",
                                    "May-Ago-24 - TIDBIS22M",
                                    "Ene-Abr-24 - TIDBIS12M",
                                    "Sept-Dic-23 - TIDBIS02M"
                                ].map((period, i) => (
                                    <tr key={i} className="group/row hover:bg-white/[0.02] transition-colors">
                                        <td className="px-8 py-5">
                                            <p className="text-sm font-bold text-foreground/80 group-hover/row:text-accent font-mono transition-colors">{period}</p>
                                        </td>
                                        <td className="px-8 py-5 text-right">
                                            <button className="inline-flex items-center gap-2 px-6 py-2 rounded-xl bg-accent text-accent-foreground text-[10px] font-black uppercase tracking-widest shadow-lg shadow-accent/20 hover:scale-105 active:scale-95 transition-all">
                                                <Download className="h-3.5 w-3.5" />
                                                Descargar
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            )}

            {activeTab === "Estadias" && (
                <div className="p-20 flex flex-col items-center justify-center opacity-40">
                    <Clock className="h-12 w-12 text-accent mb-4 animate-spin-slow" />
                    <p className="text-sm font-bold uppercase tracking-widest">Cargando Informe de Estadías...</p>
                </div>
            )}
        </div>
    );
}
