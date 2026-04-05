"use client";

import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { FadeIn } from "@/src/components/animations/Animations";
import { Bot, Gamepad2, Blocks, Cpu, Code2 } from "lucide-react";

const programs = [
  {
    title: "3D Architecture & Engineering",
    description: "Design and build virtual worlds and structural models.",
    age: "10-17",
    price: "$120/mo",
    icon: <Blocks className="w-10 h-10 text-teal-500" />,
    color: "group-hover:bg-teal-50",
    border: "hover:border-teal-300"
  },
  {
    title: "Robotics Design",
    description: "Build physical robots and learn to program their movements.",
    age: "8-16",
    price: "$150/mo",
    icon: <Bot className="w-10 h-10 text-peach-500" />,
    color: "group-hover:bg-peach-50",
    border: "hover:border-peach-300"
  },
  {
    title: "Microsoft Micro:bit",
    description: "Hands-on electronics with fun programmable boards.",
    age: "7-12",
    price: "$90/mo",
    icon: <Cpu className="w-10 h-10 text-gold-500" />,
    color: "group-hover:bg-gold-50",
    border: "hover:border-gold-300"
  },
  {
    title: "Code Combat",
    description: "Learn Python and JavaScript by playing an RPG game.",
    age: "9-15",
    price: "$100/mo",
    icon: <Gamepad2 className="w-10 h-10 text-indigo-500" />,
    color: "group-hover:bg-indigo-50",
    border: "hover:border-indigo-300"
  },
  {
    title: "General Coding",
    description: "Master modern web development, apps, and logic.",
    age: "10-17",
    price: "$110/mo",
    icon: <Code2 className="w-10 h-10 text-emerald-500" />,
    color: "group-hover:bg-emerald-50",
    border: "hover:border-emerald-300"
  }
];

export function Trainings() {
  return (
    <section id="trainings" className="py-24 pb-32 bg-white relative color-section" data-color="#ffffff">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Our Premium Programs
            </h2>
            <p className="text-lg text-slate-600">
              Future-proof your child with interactive, fun, and highly advanced technical skills.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((prog, index) => (
            <FadeIn key={prog.title} delay={index * 0.1} y={40}>
              <Card className={`group h-full flex flex-col transition-all duration-500 cursor-pointer ${prog.border} hover:-translate-y-2`}>
                <CardHeader>
                  <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 bg-slate-50 ${prog.color}`}>
                    {prog.icon}
                  </div>
                  <CardTitle className="text-xl text-slate-800">{prog.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-slate-600 mb-4">{prog.description}</p>
                  <div className="flex items-center gap-2 text-sm font-semibold text-slate-500 bg-slate-100 w-fit px-3 py-1 rounded-full">
                     Ages {prog.age}
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between items-center border-t border-slate-100 pt-6">
                  <span className="text-xl font-bold text-slate-800">{prog.price}</span>
                  <Button variant="ghost" size="sm" className="font-bold">
                    Enroll Now →
                  </Button>
                </CardFooter>
              </Card>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
