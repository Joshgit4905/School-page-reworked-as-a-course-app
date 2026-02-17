"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  LogIn,
  KeyRound,
  Building2,
  GraduationCap,
  BookOpen,
  LogOut,
  LayoutDashboard,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Accesos", href: "#accesos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

const quickActions = [
  { label: "Iniciar Sesion", icon: LogIn, href: "#login" },
  { label: "Recuperar Clave", icon: KeyRound, href: "#recuperar" },
  { label: "Empresas", icon: Building2, href: "#empresas" },
  { label: "Ingenierias", icon: GraduationCap, href: "#ingenierias" },
  { label: "Maestrias", icon: BookOpen, href: "#maestrias" },
];

export function Navbar({
  onLoginClick,
}: {
  onLoginClick: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    router.push("/");
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-white/5"
          : "bg-transparent"
          }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-8 py-5 transition-all duration-500">
          {/* Logo - Refined Proportions */}
          <Link href="/" className="group flex items-center gap-3 transition-transform active:scale-95">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-accent shadow-lg shadow-accent/20">
              <span className="text-base font-bold text-accent-foreground">P</span>
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
                Proyecta
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-accent/60">
                UTCH SYSTEM
              </span>
            </div>
          </Link>

          {/* Desktop Nav - Clean & Minimal */}
          <nav className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative rounded-xl px-4 py-2 text-sm font-semibold text-muted-foreground transition-all hover:bg-white/5 hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA - Clean Glass */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuthenticated ? (
              <>
                <Link
                  href="/portal"
                  className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-5 py-2 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/10 active:scale-95"
                >
                  <LayoutDashboard className="h-4 w-4 text-accent" />
                  Mi Portal
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="group flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/10 border border-destructive/20 transition-all hover:bg-destructive hover:text-white"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={onLoginClick}
                className="rounded-xl bg-accent px-6 py-2 text-sm font-bold text-white shadow-lg shadow-accent/20 transition-all hover:brightness-110 active:scale-95 border border-white/10"
              >
                Ingresar
              </button>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground transition-colors hover:bg-primary-foreground/10 md:hidden"
            aria-label={mobileOpen ? "Cerrar menu" : "Abrir menu"}
          >
            <AnimatePresence mode="wait">
              {mobileOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X className="h-5 w-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        {/* Accent line at bottom of navbar */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-accent/50 to-transparent" />
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-primary/98 backdrop-blur-xl md:hidden"
          >
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="flex h-full flex-col justify-center px-8"
            >
              {/* Authenticated user info in mobile */}
              {isAuthenticated && user && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  className="mb-8 rounded-xl border border-primary-foreground/10 p-4"
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-bold text-sm">
                      {user.nombre.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-primary-foreground">
                        {user.nombre} {user.apellidos}
                      </p>
                      <p className="text-xs text-primary-foreground/50">
                        {user.matricula}
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              <div className="mb-12 space-y-2">
                {isAuthenticated && (
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.12, duration: 0.4, ease: "easeOut" }}
                  >
                    <Link
                      href="/portal"
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center gap-4 rounded-xl py-4 text-3xl font-bold text-accent transition-colors"
                    >
                      <span className="h-px w-8 bg-accent" />
                      Mi Portal
                    </Link>
                  </motion.div>
                )}
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.15 + i * 0.08,
                      duration: 0.4,
                      ease: "easeOut",
                    }}
                    className="group flex items-center gap-4 rounded-xl py-4 text-3xl font-bold text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                  >
                    <span className="h-px w-0 bg-accent transition-all duration-300 group-hover:w-8" />
                    {link.label}
                  </motion.a>
                ))}
              </div>

              {!isAuthenticated && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="space-y-3"
                >
                  <p className="mb-4 text-xs font-medium uppercase tracking-widest text-primary-foreground/40">
                    Acceso rapido
                  </p>
                  {quickActions.map((action) => (
                    <a
                      key={action.href}
                      href={action.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm text-primary-foreground/60 transition-all hover:bg-primary-foreground/5 hover:text-primary-foreground"
                    >
                      <action.icon className="h-4 w-4 text-accent" />
                      {action.label}
                    </a>
                  ))}
                </motion.div>
              )}

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7, duration: 0.4 }}
                className="mt-12"
              >
                {isAuthenticated ? (
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-primary-foreground/20 py-4 text-center text-base font-semibold text-primary-foreground transition-all hover:border-accent hover:text-accent"
                  >
                    <LogOut className="h-5 w-5" />
                    Cerrar Sesion
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onLoginClick();
                    }}
                    className="w-full rounded-xl bg-accent py-4 text-center text-base font-semibold text-accent-foreground transition-all hover:brightness-110"
                  >
                    Ingresar a Proyecta
                  </button>
                )}
              </motion.div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
