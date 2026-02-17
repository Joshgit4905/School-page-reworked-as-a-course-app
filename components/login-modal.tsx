"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, EyeOff, User, Lock, Loader2, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export function LoginModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [matricula, setMatricula] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const ok = await login(matricula, password);

    if (ok) {
      setIsLoading(false);
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        onClose();
        router.push("/portal");
      }, 1000);
    }
  };

  const handleClose = () => {
    setMatricula("");
    setPassword("");
    setSuccess(false);
    setIsLoading(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 bg-foreground/60 backdrop-blur-sm"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-md overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              aria-label="Cerrar"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Top accent */}
            <div className="h-1 w-full bg-gradient-to-r from-accent via-accent/60 to-transparent" />

            <div className="p-8">
              {/* Success State */}
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    >
                      <CheckCircle className="h-16 w-16 text-accent" />
                    </motion.div>
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 }}
                      className="mt-4 text-lg font-semibold text-foreground"
                    >
                      Bienvenido!
                    </motion.p>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mt-1 text-sm text-muted-foreground"
                    >
                      Redirigiendo al portal...
                    </motion.p>
                  </motion.div>
                ) : (
                  <motion.div key="form">
                    {/* Header */}
                    <div className="mb-8 text-center">
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary"
                      >
                        <span className="text-lg font-bold text-primary-foreground">
                          P
                        </span>
                      </motion.div>
                      <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="text-xl font-bold text-foreground"
                      >
                        Bienvenido a Proyecta
                      </motion.h2>
                      <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-1 text-sm text-muted-foreground"
                      >
                        Ingresa tus credenciales institucionales
                      </motion.p>
                    </div>

                    {/* Form */}
                    <motion.form
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 }}
                      onSubmit={handleSubmit}
                      className="space-y-4"
                    >
                      {/* Matricula */}
                      <div className="space-y-2">
                        <label
                          htmlFor="matricula"
                          className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Matricula
                        </label>
                        <div className="relative">
                          <User className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <input
                            id="matricula"
                            type="text"
                            value={matricula}
                            onChange={(e) => setMatricula(e.target.value)}
                            placeholder="Ingresa tu matricula"
                            className="w-full rounded-xl border border-border bg-secondary/50 py-3.5 pl-11 pr-4 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                            required
                          />
                        </div>
                      </div>

                      {/* Password */}
                      <div className="space-y-2">
                        <label
                          htmlFor="password"
                          className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
                        >
                          Contrasena
                        </label>
                        <div className="relative">
                          <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                          <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Ingresa tu contrasena"
                            className="w-full rounded-xl border border-border bg-secondary/50 py-3.5 pl-11 pr-12 text-sm text-foreground placeholder:text-muted-foreground/50 transition-all focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
                            required
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                            aria-label={
                              showPassword
                                ? "Ocultar contrasena"
                                : "Mostrar contrasena"
                            }
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Options Row */}
                      <div className="flex items-center justify-between pt-1">
                        <label
                          className="flex items-center gap-2 cursor-pointer"
                          htmlFor="remember"
                        >
                          <input
                            id="remember"
                            type="checkbox"
                            className="h-4 w-4 rounded border-border accent-accent"
                          />
                          <span className="text-xs text-muted-foreground">
                            Recordarme
                          </span>
                        </label>
                        <button
                          type="button"
                          onClick={handleClose}
                          className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
                        >
                          Olvidaste tu clave?
                        </button>
                      </div>

                      {/* Submit */}
                      <button
                        type="submit"
                        disabled={isLoading}
                        className="group relative w-full overflow-hidden rounded-xl bg-primary py-3.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-primary/90 disabled:opacity-50"
                      >
                        {isLoading ? (
                          <span className="flex items-center justify-center gap-2">
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Verificando...
                          </span>
                        ) : (
                          <span className="relative z-10">Ingresar</span>
                        )}
                        {!isLoading && (
                          <span className="absolute inset-0 flex items-center justify-center bg-accent text-accent-foreground font-semibold text-sm opacity-0 transition-opacity group-hover:opacity-100">
                            Ingresar
                          </span>
                        )}
                      </button>
                    </motion.form>

                    {/* Divider */}
                    <div className="my-6 flex items-center gap-4">
                      <div className="h-px flex-1 bg-border" />
                      <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                        o accede como
                      </span>
                      <div className="h-px flex-1 bg-border" />
                    </div>

                    {/* Alternative access */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        className="rounded-xl border border-border bg-transparent py-3 text-xs font-medium text-foreground transition-all hover:border-accent/20 hover:bg-secondary"
                      >
                        Empresa
                      </button>
                      <button
                        type="button"
                        className="rounded-xl border border-border bg-transparent py-3 text-xs font-medium text-foreground transition-all hover:border-accent/20 hover:bg-secondary"
                      >
                        Aspirante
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
  );
}
