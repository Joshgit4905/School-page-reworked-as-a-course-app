"use client";

import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { HeroSection } from "@/components/hero-section";
import { AccessSection } from "@/components/access-section";
import { ServicesSection } from "@/components/services-section";
import { LoginModal } from "@/components/login-modal";
import { Footer } from "@/components/footer";

export default function Home() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      <Navbar onLoginClick={() => setLoginOpen(true)} />
      <HeroSection onLoginClick={() => setLoginOpen(true)} />
      <AccessSection />
      <ServicesSection />
      <Footer />
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </main>
  );
}
