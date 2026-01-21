"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowUpRight, Cpu, Wrench, PenTool } from "lucide-react"

const services = [
  {
    id: "01",
    icon: Cpu,
    title: "Automatización Industrial",
    description: "Programación PLC / SCADA / Robótica",
    longDescription: "Soluciones integrales de control y automatización para optimizar la eficiencia y seguridad de sus procesos.",
    image: "/Fotografías/ASEC-5.jpg",
  },
  {
    id: "02",
    icon: Wrench,
    title: "Mecanizado CNC",
    description: "Torneado / Fresado 5 Ejes",
    longDescription: "Manufactura de piezas complejas con precisión micrométrica utilizando tecnología de vanguardia.",
    image: "/Fotografías/ASEC-6.jpg",
  },
  {
    id: "03",
    icon: PenTool,
    title: "Diseño e Ingeniería",
    description: "CAD-CAM / Análisis FEA",
    longDescription: "Desde el concepto inicial hasta la validación final, transformamos ideas en realidad tangible.",
    image: "/Fotografías/ASEC-7.jpg",
  },
]

export function ServicesSection() {
  const [hoveredService, setHoveredService] = useState<string | null>(null)

  return (
    <section id="services" className="bg-white py-24 lg:py-32 relative overflow-hidden">
        {/* Soft Ambient Background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gray-50/50 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 w-full">
            <div className="flex flex-col md:flex-row justify-between items-end mb-24">
                <div className="max-w-xl">
                    <span className="text-[#0066CC] font-semibold text-sm tracking-widest uppercase mb-4 block">
                        Soluciones Integrales
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.1]">
                        Excelencia en <br/>
                        <span className="text-gray-400">Ingeniería</span>
                    </h2>
                </div>
                <div className="hidden md:block max-w-sm text-right">
                    <p className="text-gray-500 text-lg leading-relaxed">
                        Impulsamos la industria con tecnología de punta y procesos certificados.
                    </p>
                </div>
            </div>

            <div className="flex flex-col">
                {services.map((service) => (
                    <motion.div 
                        key={service.id}
                        initial="initial"
                        whileHover="hover"
                        onHoverStart={() => setHoveredService(service.image)}
                        onHoverEnd={() => setHoveredService(null)}
                        className="group relative border-t border-gray-100 py-16 cursor-pointer transition-colors duration-500 hover:border-gray-200"
                    >
                        <div className="flex flex-col md:flex-row items-baseline md:items-center justify-between gap-8 relative z-10">
                            
                            {/* Left: ID & Title */}
                            <div className="flex items-center gap-8 md:gap-16 w-full md:w-1/2">
                                <span className="font-mono text-sm text-gray-400 group-hover:text-[#0066CC] transition-colors duration-300">
                                    /{service.id}
                                </span>
                                <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 group-hover:translate-x-4 transition-transform duration-500 ease-out">
                                    {service.title}
                                </h3>
                            </div>

                            {/* Center: Description */}
                            <div className="max-w-md hidden md:block opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                                <p className="text-gray-600 text-lg">
                                    {service.description}
                                </p>
                            </div>

                            {/* Right: Action */}
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-500 ease-out">
                                <span className="text-sm font-medium text-gray-900">Explorar</span>
                                <div className="p-2 rounded-full bg-gray-100 group-hover:bg-[#0066CC] transition-colors duration-300">
                                    <ArrowUpRight className="w-5 h-5 text-gray-900 group-hover:text-white transition-colors duration-300" />
                                </div>
                            </div>
                        </div>

                        {/* Hover Background Accent */}
                        <motion.div 
                            variants={{
                                initial: { height: 0, opacity: 0 },
                                hover: { height: "100%", opacity: 1 }
                            }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 bg-gray-50/50 -z-10"
                        />
                    </motion.div>
                ))}
            </div>
            
            <div className="w-full h-[1px] bg-gray-100" />
        </div>

        {/* Floating Preview Image */}
        <AnimatePresence>
            {hoveredService && (
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95, y: 20, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, y: 0, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20, rotate: -2 }}
                    transition={{ duration: 0.4, type: "spring", stiffness: 100, damping: 20 }}
                    className="fixed top-1/3 right-[10%] w-[500px] h-[350px] z-20 pointer-events-none hidden lg:block rounded-2xl overflow-hidden shadow-2xl shadow-black/20"
                >
                     <img 
                        src={hoveredService} 
                        alt="Service Preview" 
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </motion.div>
            )}
        </AnimatePresence>
    </section>
  )
}
