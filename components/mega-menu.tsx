"use client";

import React from "react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  Cog,
  PenTool,
  Zap,
  Settings,
  Wrench,
  Monitor,
  CircuitBoard,
  Factory,
  Gauge,
  Box,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

interface SubService {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  details?: string[];
}

interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  image: string;
  subServices: SubService[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: "automation-control",
    name: "Automatización",
    description: "Desarrollo de automatización, robótica y fabricación.",
    image: "/Fotografías/ASEC-2.jpg",
    subServices: [
      {
        title: "Automatización Industrial",
        description: "Soluciones completas de control para procesos.",
        icon: <Cpu className="h-6 w-6" strokeWidth={1.5} />,
        href: "#automation",
        details: [
          "Sinumerik 840D / ONE",
          "Robótica Fanuc & ABB",
          "Programación PLC/HMI",
          "Motion Control",
          "Safety Integration",
          "Sistemas de Visión"
        ]
      },
      {
        title: "Robótica Industrial",
        description: "Integración de celdas robotizadas de alto rendimiento.",
        icon: <Monitor className="h-6 w-6" strokeWidth={1.5} />,
        href: "#robotics",
      },
      {
        title: "Líneas de Producción",
        description: "Fabricación de líneas completas llave en mano.",
        icon: <Factory className="h-6 w-6" strokeWidth={1.5} />,
        href: "#production-lines",
      },
      {
        title: "Estaciones Automatizadas",
        description: "Estaciones independientes para procesos específicos.",
        icon: <Gauge className="h-6 w-6" strokeWidth={1.5} />,
        href: "#stations",
      },
    ],
  },
  {
    id: "commissioning",
    name: "Arranque y Puesta en Marcha",
    description: "Apoyo especializado desde programación hasta validación.",
    image: "/Fotografías/ASEC-3.jpg",
    subServices: [
      {
        title: "Programación PLC/HMI",
        description: "Desarrollo experto para diversas marcas y estándares.",
        icon: <Zap className="h-6 w-6" strokeWidth={1.5} />,
        href: "#programming",
      },
      {
        title: "Commissioning",
        description: "Arranque seguro y eficiente de maquinaria industrial.",
        icon: <CircuitBoard className="h-6 w-6" strokeWidth={1.5} />,
        href: "#startup",
      },
      {
        title: "Instalación Electro-Mecánica",
        description: "Montaje profesional de equipos en planta.",
        icon: <Wrench className="h-6 w-6" strokeWidth={1.5} />,
        href: "#installation",
      },
      {
        title: "Validación FAT/SAT",
        description: "Pruebas rigurosas para asegurar cumplimiento.",
        icon: <Box className="h-6 w-6" strokeWidth={1.5} />,
        href: "#validation",
      },
    ],
  },
  {
    id: "design-machining",
    name: "Diseño y Manufactura",
    description: "Soluciones integrales de diseño mecánico y CNC.",
    image: "/Fotografías/ASEC-4.jpg",
    subServices: [
      {
        title: "Maquinados CNC",
        description: "Precisión milimétrica para piezas complejas.",
        icon: <Settings className="h-6 w-6" strokeWidth={1.5} />,
        href: "#cnc",
        details: [
            "Fresado 5 Ejes",
            "Torneado CNC",
            "Rectificado",
            "Marcado Láser",
            "Dureza",
            "Impresión 3D"
        ]
      },
      {
        title: "Refacciones Industriales",
        description: "Fabricación de piezas de reemplazo urgentes.",
        icon: <Cog className="h-6 w-6" strokeWidth={1.5} />,
        href: "#replacement",
        details: [
            "Piezas de Contacto",
            "Herramental",
            "Fixturas",
            "Ingeniería Inversa"
        ]
      },
      {
        title: "Diseño Mecánico",
        description: "Desde el concepto hasta la fabricación final.",
        icon: <PenTool className="h-6 w-6" strokeWidth={1.5} />,
        href: "#design",
         details: [
            "Diseño de Fixturas",
            "Grippers y EOAT",
            "Pallets",
            "Mecanismos",
            "Simulación 3D"
        ]
      },
    ],
  },
];

interface MegaMenuDropdownProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export function MegaMenuDropdown({
  activeTab,
  setActiveTab,
}: MegaMenuDropdownProps) {
  const activeCategory = serviceCategories.find((cat) => cat.id === activeTab)!;
  const [hoveredSubService, setHoveredSubService] = useState<SubService | null>(null);

  React.useEffect(() => {
    if (activeCategory.subServices.length > 0) {
      setHoveredSubService(activeCategory.subServices[0]);
    }
  }, [activeCategory]);

  return (
    <div className="flex h-[500px] bg-transparent">
      {/* Sidebar - Categories */}
      <div className="w-64 bg-gray-50/50 backdrop-blur-md border-r border-gray-100 flex flex-col py-6">
        {serviceCategories.map((category) => (
          <button
            key={category.id}
            onMouseEnter={() => setActiveTab(category.id)}
            className={`w-full px-6 py-3.5 text-left flex items-center justify-between group transition-all duration-300 relative ${
              activeTab === category.id
                ? "text-primary bg-white shadow-sm"
                : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
            }`}
          >
            {activeTab === category.id && (
                <motion.div 
                    layoutId="activeTabIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" 
                />
            )}
            <span className={`text-sm font-medium ${activeTab === category.id ? "font-semibold" : ""}`}>
                {category.name}
            </span>
            {activeTab === category.id && (
                <ChevronRight className="w-4 h-4 text-primary animate-in fade-in slide-in-from-left-1 duration-300" />
            )}
          </button>
        ))}
      </div>

      {/* Middle - Sub Services List */}
      <div className="w-80 bg-white/80 backdrop-blur-sm border-r border-gray-100 py-6 overflow-y-auto">
         <div className="px-6 pb-4 mb-2 border-b border-gray-50">
            <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest">
               Explorar {activeCategory.name}
            </h3>
         </div>
        
        <div className="flex flex-col gap-1 px-3">
          {activeCategory.subServices.map((service) => (
            <button
              key={service.title}
              onMouseEnter={() => setHoveredSubService(service)}
              className={`w-full px-4 py-3 text-left rounded-lg transition-all duration-200 group flex items-start gap-4 ${
                hoveredSubService?.title === service.title
                  ? "bg-primary/5 shadow-sm ring-1 ring-primary/10"
                  : "hover:bg-gray-50"
              }`}
            >
              <div className={`mt-0.5 p-1.5 rounded-md transition-colors ${
                  hoveredSubService?.title === service.title ? "bg-white text-primary shadow-sm" : "bg-gray-100 text-gray-500 group-hover:bg-white group-hover:text-gray-700"
              }`}>
                   {React.isValidElement(service.icon) && React.cloneElement(service.icon as React.ReactElement<any>, { className: "w-5 h-5" })}
              </div>
              <div>
                  <span className={`block text-sm font-semibold mb-1 transition-colors ${
                      hoveredSubService?.title === service.title ? "text-primary" : "text-gray-700"
                  }`}>
                    {service.title}
                  </span>
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {service.description}
                  </p>
              </div>
            </button>
          ))}
        </div>
      </div>

       {/* Right - Detail Showcase */}
      <div className="flex-1 bg-white relative p-8 flex flex-col justify-center overflow-hidden">
           {/* Ambient Background */}
           <div className="absolute top-0 right-0 w-3/4 h-full bg-gradient-to-l from-gray-50/80 to-transparent pointer-events-none" />
           <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

           <AnimatePresence mode="wait">
              {hoveredSubService && (
                  <motion.div
                      key={hoveredSubService.title}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="relative z-10 h-full flex flex-col"
                  >
                        {/* Large Icon Watermark */}
                        <div className="absolute right-0 top-0 text-gray-100/50 -z-10 transform translate-x-1/4 -translate-y-1/4">
                            {React.isValidElement(hoveredSubService.icon) && React.cloneElement(hoveredSubService.icon as React.ReactElement<any>, { className: "w-64 h-64", strokeWidth: 0.5 })}
                        </div>

                      <div className="mb-8">
                         <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-4">
                            Destacado
                         </div>
                         <h2 className="text-3xl font-bold text-gray-900 mb-3 tracking-tight">
                            {hoveredSubService.title}
                         </h2>
                         <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                            {hoveredSubService.description}
                         </p>
                      </div>

                       {hoveredSubService.details && (
                           <div className="grid grid-cols-2 gap-x-8 gap-y-3 mb-10 bg-gray-50/80 p-6 rounded-2xl border border-gray-100 backdrop-blur-sm">
                               {hoveredSubService.details.map((detail, idx) => (
                                   <div key={idx} className="flex items-center gap-3 text-sm text-gray-700">
                                       <div className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_currentColor]" />
                                       {detail}
                                   </div>
                               ))}
                           </div>
                       )}

                       <div className="mt-auto">
                          <a 
                              href={hoveredSubService.href}
                              className="group inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all"
                          >
                              Ver detalles completos
                              <ArrowRight className="w-4 h-4" />
                          </a>
                       </div>
                  </motion.div>
              )}
           </AnimatePresence>
      </div>
    </div>
  );
}
