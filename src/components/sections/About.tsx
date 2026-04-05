"use client";

import { FadeIn, ParallaxLayer } from "@/src/components/animations/Animations";
import { Cpu, Code2, PenTool } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-slate-50 color-section" data-color="#f8fafc">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative h-[400px] sm:h-[500px] w-full flex items-center justify-center">
            <FadeIn className="h-full w-full relative z-10">
              <div className="w-full h-full rounded-[2rem] overflow-hidden shadow-peach border border-white/60 bg-white p-2 group">
                <div className="w-full h-full rounded-3xl bg-peach-100 flex items-center justify-center overflow-hidden relative transition-transform duration-700 group-hover:scale-[1.02]">
                  <div className="absolute inset-0 bg-gradient-to-br from-peach-200 to-peach-100 opacity-50"></div>
                  <span className="text-6xl absolute z-0 opacity-20">🌟</span>
                  <div className="z-10 text-center px-4">
                     <p className="text-peach-700 font-bold text-2xl">Empowering Young Minds</p>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Premium Floating Icons */}
            <ParallaxLayer speed={0.6} className="absolute -top-10 right-0 z-20">
              <div className="w-20 h-20 glass rounded-2xl flex items-center justify-center shadow-peach bg-white animate-float-slow">
                <Cpu className="w-10 h-10 text-peach-500" />
              </div>
            </ParallaxLayer>

            <ParallaxLayer speed={-0.3} className="absolute bottom-0 -left-10 z-20">
              <div className="w-18 h-18 glass rounded-full flex items-center justify-center shadow-teal bg-white animate-float-fast">
                <Code2 className="w-8 h-8 text-teal-500" />
              </div>
            </ParallaxLayer>

            <ParallaxLayer speed={0.2} className="absolute -bottom-12 right-20 z-20">
              <div className="w-16 h-16 glass rounded-2xl flex items-center justify-center shadow-gold bg-white animate-float-medium">
                <PenTool className="w-8 h-8 text-gold-500" />
              </div>
            </ParallaxLayer>

            {/* Background Blurs */}
            <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-gold-200/50 rounded-full mix-blend-multiply blur-3xl opacity-70 z-0"></div>
            <div className="absolute -top-8 -left-8 w-48 h-48 bg-teal-200/50 rounded-full mix-blend-multiply blur-3xl opacity-70 z-0"></div>
          </div>

          <div className="space-y-8">
            <FadeIn>
              <h2 className="text-4xl lg:text-5xl font-bold text-slate-800 leading-tight">
                Where Imagination Meets <span className="text-peach-500">Innovation</span>
              </h2>
            </FadeIn>
            <div className="space-y-6">
              <FadeIn delay={0.1}>
                <p className="text-lg text-slate-600 leading-relaxed">
                  KidsAcademi was founded with a single goal: to turn passive screen time into active, creative learning. We believe that every child has the potential to become a creator of technology, not just a consumer.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Our curriculum bridges the gap between fun and education, employing a hands-on, project-based approach that feels more like play than work. From programming logic to electrical engineering, we nurture the innovators of tomorrow.
                </p>
              </FadeIn>
            </div>
            <FadeIn delay={0.3}>
              <div className="grid grid-cols-2 gap-6 pt-4">
                <div className="glass p-8 rounded-[2rem] border border-white/50 bg-white/60 shadow-sm hover:shadow-card-hover transition-all">
                  <h4 className="text-4xl font-bold text-teal-500 mb-2">500+</h4>
                  <p className="text-slate-600 font-semibold tracking-wide uppercase text-xs">Happy Students</p>
                </div>
                <div className="glass p-8 rounded-[2rem] border border-white/50 bg-white/60 shadow-sm hover:shadow-card-hover transition-all">
                  <h4 className="text-4xl font-bold text-gold-500 mb-2">15+</h4>
                  <p className="text-slate-600 font-semibold tracking-wide uppercase text-xs">Expert Mentors</p>
                </div>
              </div>
            </FadeIn>
          </div>

        </div>
      </div>
    </section>
  );
}
