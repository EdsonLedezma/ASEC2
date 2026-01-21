"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Play } from "lucide-react"

export function HeroSection() {
  return (
<<<<<<< HEAD
    <section className="relative h-screen w-full overflow-hidden bg-black flex items-center">
      {/* FULL WIDTH VIDEO BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <video
=======
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.video
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
          src="/C009.mp4"
          autoPlay
          loop
          muted
          playsInline
<<<<<<< HEAD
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
=======
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-24 lg:py-32">
        <div className="max-w-2xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 border border-white/20 backdrop-blur-sm rounded-full mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(255,255,255,0.5)]" />
            <span className="text-sm text-white font-medium drop-shadow-md">
              Certificado ISO 9001:2015
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
            </span>
          </div>

<<<<<<< HEAD
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-[0.9] tracking-tighter mb-8">
            PRECISIÓN
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
              ABSOLUTA
=======
          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight mb-6 text-balance drop-shadow-lg"
          >
            Ingeniería{" "}
            <span className="relative">
              Sin Límites
              <span className="absolute bottom-2 left-0 right-0 h-3 bg-primary/40 -z-10" />
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
            </span>
          </h1>

<<<<<<< HEAD
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl font-light leading-relaxed mb-10 border-l-2 border-white/20 pl-6">
            Ingeniería de clase mundial y soluciones de automatización industrial desde Chihuahua para el mundo.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Button 
                size="lg" 
                className="bg-[#0066CC] hover:bg-[#0055aa] text-white h-14 px-8 text-lg font-bold tracking-wide rounded-none border border-transparent hover:border-white/20 transition-all"
=======
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-white/90 max-w-xl leading-relaxed mb-10 drop-shadow-md font-medium"
          >
            Desde Chihuahua para el mundo — entregando automatización de precisión, 
            mecanizado CNC y soluciones de diseño mecánico que impulsan la 
            excelencia en manufactura.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 h-14 text-base rounded-lg group shadow-lg"
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
            >
              INICIAR PROYECTO
            </Button>
<<<<<<< HEAD
            
            <Button 
                variant="outline"
                size="lg"
                className="bg-transparent border-white/30 text-white hover:bg-white hover:text-black h-14 px-8 text-lg font-medium tracking-wide rounded-none backdrop-blur-sm"
=======
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/20 hover:text-white font-semibold px-8 h-14 text-base rounded-lg backdrop-blur-sm shadow-md"
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
            >
              <Play className="mr-3 w-5 h-5 fill-current" />
              VER REEL
            </Button>
          </div>
        </motion.div>
      </div>

<<<<<<< HEAD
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
=======
          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-12 mt-16 pt-10 border-t border-white/20"
          >
            <div>
              <div className="text-4xl font-bold text-white drop-shadow-md">25+</div>
              <div className="text-sm text-white/80 mt-1 font-medium drop-shadow-sm">Años de Experiencia</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white drop-shadow-md">500+</div>
              <div className="text-sm text-white/80 mt-1 font-medium drop-shadow-sm">Proyectos Entregados</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white drop-shadow-md">98%</div>
              <div className="text-sm text-white/80 mt-1 font-medium drop-shadow-sm">Satisfacción del Cliente</div>
            </div>
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
          </motion.div>
      </div>
    </section>
  )
}
