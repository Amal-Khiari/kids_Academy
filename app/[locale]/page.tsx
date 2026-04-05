"use client";

import { useScrollColor } from "@/src/hooks/useScrollColor";
import { Hero } from "@/src/components/sections/Hero";
import { About } from "@/src/components/sections/About";
import { Trainings } from "@/src/components/sections/Trainings";
import { Testimonials } from "@/src/components/sections/Testimonials";
import { Contact } from "@/src/components/sections/Contact";
import { Footer } from "@/src/components/layout/Footer";

export default function Home() {
  useScrollColor(); // Initialize color transitioning logic

  return (
    <main className="flex flex-col min-h-screen transition-colors duration-1000">
      <Hero />
      <About />
      <Trainings />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
