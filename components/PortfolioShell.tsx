"use client";

import { useState } from "react";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Header, { type PortfolioTab } from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

export default function PortfolioShell() {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("perfil");

  const panels = [
    { id: "perfil" as const, content: <About /> },
    { id: "proyectos" as const, content: <Projects /> },
    { id: "stack" as const, content: <Skills /> },
    { id: "contacto" as const, content: <Contact /> },
  ];

  return (
    <main className="flex min-h-screen flex-col items-center px-4 sm:px-8">
      <div className="w-full max-w-5xl">
        <Header activeTab={activeTab} onSelectTab={setActiveTab} />
        <Hero onNavigate={setActiveTab} />

        <div className="mt-4 overflow-hidden rounded-2xl border border-surfaceLine bg-surface/50">
          {panels.map((panel) => (
            <div
              key={panel.id}
              id={`panel-${panel.id}`}
              role="tabpanel"
              aria-labelledby={`tab-${panel.id}`}
              tabIndex={0}
              hidden={activeTab !== panel.id}
              className="animate-rise outline-none"
            >
              {panel.content}
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
