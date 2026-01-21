"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center">
      {/* FULL WIDTH VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
          src="/C009.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-60"
        />
        {/* Technical Grid Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-20" 
          style={{ 
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', 
            backgroundSize: '50px 50px' 
          }} 
        />
        {/* Gradient Fade for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
      </div>

      <div className="relative z-10 w-full px-8 md:px-16 lg:px-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[1px] w-12 bg-[#0066CC]" />
            <span className="text-[#0066CC] font-mono text-sm tracking-widest uppercase">
              ESTADO DEL SISTEMA: OPERATIVO
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-8">
            PRECISIÓN
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              ABSOLUTA
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light leading-relaxed mb-10 border-l-2 border-white/20 pl-6">
            Ingeniería de clase mundial y soluciones de automatización industrial desde Chihuahua para el mundo.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Button 
                size="lg" 
                className="bg-[#0066CC] hover:bg-[#0055aa] text-white h-14 px-8 text-lg font-bold tracking-wide rounded-none border border-transparent hover:border-white/20 transition-all"
            >
              INICIAR PROYECTO
            </Button>
            
            <Button 
                variant="outline"
                size="lg"
                className="bg-transparent border-white/30 text-white hover:bg-white hover:text-black h-14 px-8 text-lg font-medium tracking-wide rounded-none backdrop-blur-sm"
            >
              <Play className="mr-3 w-5 h-5 fill-current" />
              VER REEL
            </Button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Ticker/Status */}
      <div className="absolute bottom-0 left-0 right-0 h-16 border-t border-white/10 bg-black/80 backdrop-blur-sm flex items-center px-8 justify-between">
          <div className="flex gap-8 text-xs font-mono text-gray-500">
              <span className="hidden md:inline">CPU: NORMAL</span>
              <span className="hidden md:inline">MEM: OPTIMO</span>
              <span>RED: CONECTADO</span>
          </div>

          <motion.div 
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex items-center gap-2 text-white/50 text-xs font-mono uppercase tracking-widest cursor-pointer hover:text-white transition-colors"
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          >
              DESPLAZAR PARA DATOS
              <ArrowDown className="w-3 h-3" />
          </motion.div>
      </div>
    </section>
  )
}
