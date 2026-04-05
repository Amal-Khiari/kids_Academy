"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocale } from "next-intl";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const locale = useLocale();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const switchLocale = (newLocale: string) => {
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    window.location.href = newPath;
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6",
        isScrolled ? "py-4" : "py-6"
      )}
    >
      <div
        className={cn(
          "container mx-auto flex items-center justify-between rounded-full transition-all duration-300 px-8 py-4",
          isScrolled
            ? "glass shadow-glass-lg bg-white/70 border-white/40"
            : "bg-transparent"
        )}
      >
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-peach-500 flex items-center justify-center text-white font-bold text-xl shadow-teal group-hover:rotate-12 transition-transform">
            K
          </div>
          <span className="font-bold text-xl tracking-tight text-slate-800">
            Kids<span className="text-peach-500">Academi</span>
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
          <Link href={`/${locale}#home`} className="hover:text-peach-500 transition-colors">Home</Link>
          <Link href={`/${locale}#about`} className="hover:text-peach-500 transition-colors">About</Link>
          <Link href={`/${locale}#trainings`} className="hover:text-peach-500 transition-colors">Trainings</Link>
          <Link href={`/${locale}#testimonials`} className="hover:text-peach-500 transition-colors">Testimonials</Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex gap-2">
            {["en", "fr", "ar"].map((lang) => (
              <button
                key={lang}
                onClick={() => switchLocale(lang)}
                className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold uppercase transition-all",
                  locale === lang
                    ? "bg-slate-800 text-white shadow-md"
                    : "bg-slate-100 text-slate-500 hover:bg-slate-200"
                )}
              >
                {lang}
              </button>
            ))}
          </div>
          <Button size="sm" className="hidden sm:flex">
            Contact
          </Button>
          
          {/* Mobile Menu Toggle (Placeholder) */}
          <button className="md:hidden w-10 h-10 rounded-full bg-slate-100 flex flex-col items-center justify-center gap-1.5 focus:outline-none">
            <span className="w-5 h-0.5 bg-slate-800"></span>
            <span className="w-5 h-0.5 bg-slate-800"></span>
          </button>
        </div>
      </div>
    </nav>
  );
}
