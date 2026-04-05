"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Button } from "@/src/components/ui/button";
import { FadeIn, ParallaxLayer } from "@/src/components/animations/Animations";

export function Hero() {
  const t = useTranslations("Index");

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-50 to-peach-50/30 pt-24 pb-16 color-section" data-color="#f8fafc">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Text Content */}
          <div className="order-2 lg:order-1 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8">
            <FadeIn y={40}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-peach/10 text-peach-500 font-semibold text-sm shadow-sm glass border-peach/20 mb-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-peach-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-peach-500"></span>
                </span>
                New Programs Available
              </div>
            </FadeIn>

            <FadeIn delay={0.1} y={40}>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-800 leading-tight">
                {t("title")?.replace("🚀", "")}
                <span className="inline-block animate-bounce-soft ml-2">🚀</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2} y={40}>
              <p className="text-lg lg:text-xl text-slate-600 max-w-lg leading-relaxed">
                {t("description")}
              </p>
            </FadeIn>

            <FadeIn delay={0.3} y={40}>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="text-lg">
                  {t("start_learning")}
                </Button>
                <Button variant="secondary" size="lg" className="text-lg text-slate-800 bg-white hover:bg-slate-50">
                  {t("discover_programs")}
                </Button>
              </div>
            </FadeIn>
          </div>

          {/* Right Image Content */}
          <div className="order-1 lg:order-2 relative h-[400px] sm:h-[500px] lg:h-[600px] w-full flex items-center justify-center">
            
            <FadeIn delay={0.2} className="relative w-full h-full z-10 flex items-center justify-center">
              <div className="relative w-full max-w-[600px] aspect-[4/3] rounded-3xl overflow-hidden shadow-glass-lg border border-white/40 group">
                {/* Fallback pattern while image loads, or if the hero image goes missing */}
                <div className="absolute inset-0 bg-teal-100/30 animate-pulse-soft"></div>
                <Image
                  src="/images/hero.png"
                  alt="Kids learning tech"
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  priority
                />
              </div>
            </FadeIn>

            {/* Floating Elements (Cinematic) */}
            <ParallaxLayer speed={0.5} className="absolute -top-10 -right-10 z-20 animate-float-slow">
              <div className="w-24 h-24 glass rounded-2xl flex items-center justify-center bg-white/80 shadow-teal">
                <span className="text-4xl">🤖</span>
              </div>
            </ParallaxLayer>
            
            <ParallaxLayer speed={-0.3} className="absolute bottom-10 -left-10 z-20 animate-float-fast">
              <div className="w-20 h-20 glass rounded-full flex items-center justify-center bg-white/80 shadow-peach">
                <span className="text-3xl">💻</span>
              </div>
            </ParallaxLayer>
          </div>
          
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-peach/10 via-teal/5 to-transparent rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/2 z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-to-tr from-gold/10 via-peach/5 to-transparent rounded-full blur-3xl opacity-60 translate-y-1/3 -translate-x-1/3 z-0 pointer-events-none"></div>
    </section>
  );
}
