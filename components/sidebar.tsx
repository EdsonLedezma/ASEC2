"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Home, Grid, Users, Zap, Mail, ChevronRight, Menu, X } from "lucide-react"

const menuItems = [
  { icon: Home, label: "INICIO", href: "#" },
  { icon: Users, label: "NOSOTROS", href: "#mission" },
  { icon: Grid, label: "SERVICIOS", href: "#services" },
  { icon: Zap, label: "PROYECTOS", href: "#" },
  { icon: Mail, label: "CONTACTO", href: "#contact" },
]

export function Sidebar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      {/* Mobile Toggle */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 right-4 z-[60] bg-black text-white p-2"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-[280px] bg-[#0a0a0a] text-white flex flex-col border-r border-white/10
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
      `}>
        {/* Logo Area */}
        <div className="h-24 flex items-center px-8 border-b border-white/10 bg-black">
           <span className="text-2xl font-black tracking-tighter">ASEC<span className="text-[#0066CC]">.SYS</span></span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-10 px-4 space-y-2">
          {menuItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className="group flex items-center justify-between px-4 py-4 hover:bg-white/5 border border-transparent hover:border-white/10 transition-all duration-200"
            >
              <div className="flex items-center gap-4">
                <item.icon className="w-5 h-5 text-gray-500 group-hover:text-[#0066CC] transition-colors" />
                <span className="font-mono font-bold tracking-widest text-sm">{item.label}</span>
              </div>
              <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 text-[#0066CC] transition-opacity" />
            </a>
          ))}
        </nav>

        {/* Status / Footer Area */}
        <div className="p-6 border-t border-white/10 bg-black">
          <div className="mb-6">
            <div className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Estado del Sistema</div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs font-mono text-gray-300">EN LÍNEA</span>
            </div>
          </div>
          
          <button className="w-full bg-[#0066CC] hover:bg-[#0055aa] text-white font-bold py-4 px-6 text-sm tracking-widest uppercase transition-colors flex items-center justify-center gap-2 group">
            <span>Cotizar</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}
