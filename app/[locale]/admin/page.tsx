"use client";

import { useState, useEffect } from "react";
import { Button } from "@/src/components/ui/button";
import { Lock, Settings, LayoutDashboard, Users } from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");

  useEffect(() => {
    // Basic demonstration of a simple Auth check 
    if (document.cookie.includes("admin_auth=true")) {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simplified Hardcoded password for prototype (can be replaced with NextAuth/DB)
    if (password === "admin123") {
      document.cookie = "admin_auth=true; path=/; max-age=86400";
      setIsAuthenticated(true);
    } else {
      alert("Invalid password");
    }
  };

  const handleLogout = () => {
    document.cookie = "admin_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 pt-32">
        <div className="glass-card max-w-md w-full p-8 shadow-glass-lg border border-white">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-peach-100 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-peach-500" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-800 mb-6">Admin Login</h2>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter admin password..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-peach-400 bg-white"
              />
            </div>
            <Button type="submit" className="w-full">Login</Button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row pt-24 pb-12">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-100 p-6 flex flex-col min-h-[calc(100vh-6rem)]">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight mb-8">Dashboard</h2>
        <nav className="flex-1 space-y-2">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl bg-peach-50 text-peach-600 font-semibold transition-colors">
            <LayoutDashboard className="w-5 h-5" /> Programs
          </button>
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">
            <Users className="w-5 h-5" /> Testimonials
          </button>
          <button className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-50 text-slate-600 font-medium transition-colors">
            <Settings className="w-5 h-5" /> Settings
          </button>
        </nav>
        <Button variant="ghost" className="mt-auto text-slate-500 hover:text-red-500" onClick={handleLogout}>
          Logout
        </Button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <div className="glass-card bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-slate-800">Manage Programs</h1>
            <Button size="sm">Add Program +</Button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-slate-500 text-sm">
                  <th className="pb-4 font-semibold w-1/3">Course Name</th>
                  <th className="pb-4 font-semibold">Age Group</th>
                  <th className="pb-4 font-semibold">Price</th>
                  <th className="pb-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-4 flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center text-teal-600 font-bold">3D</div>
                    3D Architecture
                  </td>
                  <td className="py-4">10-17</td>
                  <td className="py-4">$120/mo</td>
                  <td className="py-4 text-right">
                    <button className="text-slate-400 hover:text-peach-500 font-medium text-sm transition-colors">Edit</button>
                  </td>
                </tr>
                <tr className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-4 flex gap-3 items-center">
                    <div className="w-10 h-10 rounded-xl bg-peach-100 flex items-center justify-center text-peach-600 font-bold">RB</div>
                    Robotics Design
                  </td>
                  <td className="py-4">8-16</td>
                  <td className="py-4">$150/mo</td>
                  <td className="py-4 text-right">
                    <button className="text-slate-400 hover:text-peach-500 font-medium text-sm transition-colors">Edit</button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
