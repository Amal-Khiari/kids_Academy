import Link from "next/link";
import { InteractiveBubbles } from "./InteractiveBubbles";

export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-16 text-slate-300">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-peach-500 flex items-center justify-center text-white font-bold text-xl shadow-teal">
                K
              </div>
              <span className="font-bold text-2xl tracking-tight text-white">
                Kids<span className="text-peach-500">Academi</span>
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
              Equipping the next generation with the technical skills, creativity, and confidence to build the future.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-peach-500 hover:text-white cursor-pointer transition-colors font-bold text-xs">X</div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-peach-500 hover:text-white cursor-pointer transition-colors font-bold text-xs">IN</div>
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-peach-500 hover:text-white cursor-pointer transition-colors font-bold text-xs">FB</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#about" className="hover:text-peach-400 transition-colors">Our Story</Link></li>
              <li><Link href="#trainings" className="hover:text-peach-400 transition-colors">Programs & Pricing</Link></li>
              <li><Link href="#testimonials" className="hover:text-peach-400 transition-colors">Parent Reviews</Link></li>
              <li><Link href="#contact" className="hover:text-peach-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="hover:text-teal-400 transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-teal-400 transition-colors">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between">
          <p className="text-slate-500 text-sm">© {new Date().getFullYear()} KidsAcademi. All rights reserved.</p>
        </div>
      </div>
      
      <InteractiveBubbles />
    </footer>
  );
}
