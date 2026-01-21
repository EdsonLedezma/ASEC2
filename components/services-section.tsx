"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Cpu, Wrench, PenTool } from "lucide-react"

const services = [
  {
    id: "01",
    icon: Cpu,
<<<<<<< HEAD
    title: "AUTOMATIZACIÓN INDUSTRIAL",
    description: "Programación PLC / SCADA / Robótica Fanuc & ABB",
=======
    title: "Automatización Industrial",
    description:
      "Soluciones completas de automatización incluyendo programación de PLC, sistemas SCADA, integración de robótica y optimización de procesos.",
    features: ["Programación de PLC", "Sistemas SCADA", "Integración de Robótica", "Optimización de Procesos"],
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
    image: "/Fotografías/ASEC-5.jpg",
  },
  {
    id: "02",
    icon: Wrench,
<<<<<<< HEAD
    title: "MECANIZADO CNC DE PRECISIÓN",
    description: "Torneado / Fresado 5 Ejes / Tolerancia ±0.001mm",
=======
    title: "Mecanizado CNC",
    description:
      "Servicios de mecanizado CNC de precisión desde prototipos hasta producción de alto volumen con tolerancias de hasta 0.001mm.",
    features: ["Fresado de 5 Ejes", "Torneado CNC", "Electroerosión por Hilo", "Prototipado Rápido"],
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
    image: "/Fotografías/ASEC-6.jpg",
  },
  {
    id: "03",
    icon: PenTool,
<<<<<<< HEAD
    title: "DISEÑO E INGENIERÍA",
    description: "CAD-CAM SolidWorks / Análisis FEA / Prototipado",
=======
    title: "Diseño Industrial",
    description:
      "Servicios integrales de ingeniería mecánica incluyendo CAD/CAM, simulación FEA y diseño de maquinaria personalizada.",
    features: ["Servicios CAD/CAM", "Análisis FEA", "Diseño de Maquinaria", "Ingeniería Inversa"],
>>>>>>> 54be9d13b34bf52e71c3ad92f484897ad1ee1e12
    image: "/Fotografías/ASEC-7.jpg",
  },
]

export function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<string | null>(null)

  return (
    <section id="services" className="bg-white text-black py-24 relative overflow-hidden">
      {/* Background Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.05]" 
        style={{ 
          backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} 
      />

      <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end border-b border-black pb-8">
            <div>
                <span className="block font-mono text-xs tracking-widest text-[#0066CC] mb-2">
                    // INDICE_DE_CAPACIDADES
                </span>
                <h2 className="text-5xl md:text-6xl font-black tracking-tighter uppercase">
                    Nuestros<br/>Servicios
                </h2>
            </div>
            <div className="hidden md:block text-right">
                <p className="font-mono text-xs text-gray-500 max-w-xs">
                    SELECCIONE UN MÓDULO PARA VER ESPECIFICACIONES
                    <br/>Estado: OPERATIVO
                </p>
            </div>
        </div>

        {/* Interactive List */}
        <div className="flex flex-col">
            {services.map((service) => (
                <motion.div 
                    key={service.id}
                    initial="initial"
                    whileHover="hover"
                    onHoverStart={() => setHoveredService(service.image)}
                    onHoverEnd={() => setHoveredService(null)}
                    className="group border-b border-gray-200 hover:border-black py-12 flex flex-col md:flex-row justify-between items-center cursor-pointer transition-colors duration-300"
                >
                    <div className="flex items-center gap-8 w-full md:w-auto">
                        <span className="font-mono text-xl text-gray-300 group-hover:text-[#0066CC] transition-colors">
                            {service.id}
                        </span>
                        <div>
                            <h3 className="text-2xl md:text-4xl font-bold tracking-tight mb-2 group-hover:translate-x-4 transition-transform duration-300">
                                {service.title}
                            </h3>
                            <p className="font-mono text-xs md:text-sm text-gray-500 uppercase tracking-wider">
                                {service.description}
                            </p>
                        </div>
                    </div>

                    <div className="hidden md:flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <span className="font-mono text-xs mr-4 font-bold text-[#0066CC]">EXPLORAR</span>
                        <ArrowUpRight className="w-6 h-6 text-[#0066CC]" />
                    </div>
                </motion.div>
            ))}
        </div>
      </div>

      {/* Floating Image Preview (follows cursor or fixed position) */}
      <AnimatePresence>
        {hoveredService && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.9, x: 20 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9, x: 20 }}
                transition={{ duration: 0.2 }}
                className="hidden lg:block fixed top-1/2 right-20 -translate-y-1/2 w-[400px] h-[300px] z-20 pointer-events-none overflow-hidden border-2 border-[#0066CC] shadow-2xl bg-black"
            >
                {/* Image Overlay Texture */}
                <div className="absolute inset-0 z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
                
                {/* Technical crosshairs on the image */}
                <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-white/50 z-20" />
                <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-white/50 z-20" />

                <img 
                    src={hoveredService} 
                    alt="Service Preview" 
                    className="w-full h-full object-cover opacity-80 grayscale contrast-125"
                />
            </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
