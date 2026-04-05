"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export function useScrollColor(sectionsSelector: string = ".color-section") {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const sections = gsap.utils.toArray<HTMLElement>(sectionsSelector);

    sections.forEach((section) => {
      const bgColor = section.getAttribute("data-color");

      if (bgColor) {
        ScrollTrigger.create({
          trigger: section,
          start: "top 50%",
          end: "bottom 50%",
          onEnter: () =>
            gsap.to("body", { backgroundColor: bgColor, duration: 1 }),
          onEnterBack: () =>
            gsap.to("body", { backgroundColor: bgColor, duration: 1 }),
        });
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [sectionsSelector]);
}
