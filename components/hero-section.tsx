"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-black">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <motion.video
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          src="/C009.mp4"
          autoPlay
          loop
          muted
          playsInline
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
            </span>
          </motion.div>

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
            </span>
          </motion.h1>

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
            >
              INICIAR PROYECTO
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 bg-white/5 text-white hover:bg-white/20 hover:text-white font-semibold px-8 h-14 text-base rounded-lg backdrop-blur-sm shadow-md"
            >
              <Play className="mr-3 w-5 h-5 fill-current" />
              VER REEL
            </Button>
          </motion.div>
        </div>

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
        </motion.div>
      </div>
    </section>
  )
}
