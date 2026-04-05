"use client";

import { FadeIn } from "@/src/components/animations/Animations";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Parent",
    content: "My son used to just play games all day. Now he's building them! The transformation is incredible, and the mentors are so patient.",
    rating: 5,
    bgColor: "bg-teal-50",
    shadow: "shadow-teal"
  },
  {
    name: "Omar K.",
    role: "Student (14)",
    content: "I learned how to code my own robot to navigate a maze. It was the coolest thing I've ever done. Next semester I'm doing 3D printing!",
    rating: 5,
    bgColor: "bg-peach-50",
    shadow: "shadow-peach"
  },
  {
    name: "Elena Rossi",
    role: "Parent",
    content: "The environment is so positive and encouraging. They break down complex topics like architecture into fun challenges.",
    rating: 5,
    bgColor: "bg-gold-50",
    shadow: "shadow-gold"
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-slate-50 relative color-section" data-color="#f0f7f8">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Loved by Parents & Kids
            </h2>
            <p className="text-lg text-slate-600">
              Don&apos;t just take our word for it. Look at what our community is building and saying.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <FadeIn key={idx} delay={idx * 0.15} y={30}>
              <div className={`p-8 rounded-3xl bg-white border border-white/60 ${testimonial.shadow} hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col`}>
                <div className="flex text-gold-400 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed flex-grow italic mb-6">
                  &quot;{testimonial.content}&quot;
                </p>
                <div>
                  <h5 className="font-bold text-slate-900">{testimonial.name}</h5>
                  <p className="text-sm text-slate-500 font-medium">{testimonial.role}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
