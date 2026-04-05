"use client";

import { useState } from "react";
import { FadeIn } from "@/src/components/animations/Animations";
import { Button } from "@/src/components/ui/button";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (res.ok) {
        setSuccess(true);
        (e.target as HTMLFormElement).reset();
        setTimeout(() => setSuccess(false), 5000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative bg-white color-section" data-color="#ffffff">
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto glass-card rounded-3xl overflow-hidden shadow-peach border-peach-200">
          <div className="grid grid-cols-1 md:grid-cols-2">
            
            <div className="bg-peach-500 p-12 text-white flex flex-col justify-center">
              <h3 className="text-3xl font-bold mb-4">Start Their Journey</h3>
              <p className="text-peach-50 mb-8 leading-relaxed">
                Have questions about our programs? Want to schedule a free intro session? Drop us a message, and our mentors will be in touch!
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-peach-400 flex items-center justify-center">📍</div>
                  <span className="font-medium text-peach-50">123 Tech Campus, Innovation City</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-peach-400 flex items-center justify-center">📞</div>
                  <span className="font-medium text-peach-50">+1 (555) 123-4567</span>
                </div>
              </div>
            </div>

            <div className="p-12 bg-white flex flex-col justify-center">
              <FadeIn>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Parent&apos;s Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-peach-400 transition-shadow bg-slate-50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-peach-400 transition-shadow bg-slate-50"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                    <textarea 
                      name="message"
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-peach-400 transition-shadow bg-slate-50 resize-none"
                      placeholder="Hi, I&apos;m interested in the Robotics program..."
                    ></textarea>
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? "Sending..." : "Send Message 🚀"}
                  </Button>
                  
                  {success && (
                    <p className="text-teal-600 text-center text-sm font-semibold mt-4 bg-teal-50 py-2 rounded-lg">
                      Message sent successfully! We&apos;ll be in touch soon.
                    </p>
                  )}
                </form>
              </FadeIn>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
