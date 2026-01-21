"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Mail } from "lucide-react"

export function CTASection() {
  return (
    <section id="contact" className="py-32 bg-[#0066CC] text-white relative overflow-hidden">
      {/* Massive Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none opacity-10">
        <span className="text-[20vw] font-black leading-none tracking-tighter text-white">LISTO</span>
      </div>

      <div className="max-w-5xl mx-auto px-8 relative z-10 text-center">
        <div className="inline-block mb-8 px-4 py-1 border border-white/30 rounded-full backdrop-blur-sm">
           <span className="font-mono text-sm tracking-widest">FASE_DE_INICIO_DE_PROYECTO</span>
        </div>

        <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-8 leading-tight">
          TRANSFORME SU MANUFACTURA
          <br /> HOY MISMO.
        </h2>

        <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto mb-16 font-light">
          Ingeniería de precisión lista para escalar sus operaciones.
          <br/>Contacte a nuestro equipo técnico.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Button 
                size="lg" 
                className="bg-black hover:bg-white hover:text-black text-white h-20 px-12 text-xl font-bold tracking-wide rounded-none transition-all duration-300 border-2 border-transparent hover:border-black shadow-2xl"
            >
                INICIAR COTIZACIÓN
                <ArrowRight className="ml-3 w-6 h-6" />
            </Button>
            
            <Button 
                variant="outline"
                size="lg" 
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0066CC] h-20 px-12 text-xl font-bold tracking-wide rounded-none transition-all duration-300"
            >
                <Mail className="mr-3 w-6 h-6" />
                info@asec.mx
            </Button>
        </div>

        <div className="mt-24 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center text-sm font-mono text-blue-100/60">
            <span>© 2024 ASEC SOLUTIONS</span>
            <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white transition-colors">PROTOCOLO_DE_PRIVACIDAD</a>
                <a href="#" className="hover:text-white transition-colors">TERMINOS_DE_SERVICIO</a>
            </div>
        </div>
      </div>
    </section>
  )
}
