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
  Layers,
  Box,
  ArrowRight,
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
    name: "Automatización y Control",
    description: "Desarrollo de automatización, robótica y fabricación de líneas de producción.",
    image: "/Fotografías/ASEC-2.jpg",
    subServices: [
      {
        title: "Servicios de Automatización Industrial",
        description: "Soluciones completas de automatización y control para sus procesos industriales.",
        icon: <Cpu className="h-6 w-6" strokeWidth={1.5} />,
        href: "#automation",
        details: [
          "Puesta en marcha de Sinumerik 840D y Sinumerik one",
          "Programación y puesta en marcha de robots",
          "Programación y puesta en marcha de PLC y HMI",
          "Control de movimiento",
          "Seguridad integrada",
          "Sistemas de visión",
          "Ensamble mecánico de maquinaria",
          "Cableado eléctrico"
        ]
      },
      {
        title: "Robótica Industrial",
        description: "Integración de celdas robotizadas para aumentar la productividad.",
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
    name: "Programación y Arranque",
    description: "Apoyo especializado desde la programación hasta la validación.",
    image: "/Fotografías/ASEC-3.jpg",
    subServices: [
      {
        title: "Programación",
        description: "Programación experta de PLCs, HMIs y PACs de diversas marcas.",
        icon: <Zap className="h-6 w-6" strokeWidth={1.5} />,
        href: "#programming",
      },
      {
        title: "Puesta en Marcha",
        description: "Arranque seguro y eficiente de maquinaria industrial.",
        icon: <CircuitBoard className="h-6 w-6" strokeWidth={1.5} />,
        href: "#startup",
      },
      {
        title: "Instalación",
        description: "Montaje eléctrico y mecánico de equipos en planta.",
        icon: <Wrench className="h-6 w-6" strokeWidth={1.5} />,
        href: "#installation",
      },
      {
        title: "Validación",
        description: "Pruebas SAT y FAT para asegurar el cumplimiento de estándares.",
        icon: <Box className="h-6 w-6" strokeWidth={1.5} />,
        href: "#validation",
      },
    ],
  },
  {
    id: "design-machining",
    name: "Diseño y Maquinados",
    description: "Soluciones integrales de manufactura y diseño mecánico.",
    image: "/Fotografías/ASEC-4.jpg",
    subServices: [
      {
        title: "Maquinados de Precisión CNC",
        description: "¿Necesita piezas complejas o de alta precisión? Nuestro centro de maquinado CNC de última generación combina precisión milimétrica y eficiencia operativa.",
        icon: <Settings className="h-6 w-6" strokeWidth={1.5} />,
        href: "#cnc",
        details: [
            "Fresado CNC y convencional",
            "Torneado CNC y convencional",
            "Rectificado de superficies",
            "Marcado láser",
            "Prueba de dureza",
            "Oxicorte",
            "Impresión 3D"
        ]
      },
      {
        title: "Fabricación de Piezas de Reemplazo",
        description: "Fabricamos piezas cumpliendo con los más altos estándares de calidad y tolerancias exigentes. Trabajamos en estrecha colaboración con usted.",
        icon: <Cog className="h-6 w-6" strokeWidth={1.5} />,
        href: "#replacement",
        details: [
            "Piezas de contacto",
            "Herramental de máquina",
            "Detalles de fixturas",
            "Refacciones urgentes",
            "Ingeniería inversa"
        ]
      },
      {
        title: "Diseño mecánico y Fabricación",
        description: "Servicios completos de diseño mecánico, desde el concepto hasta la fabricación final.",
        icon: <PenTool className="h-6 w-6" strokeWidth={1.5} />,
        href: "#design",
         details: [
            "Fixturas",
            "Gripper y EOAT",
            "Pallets",
            "Ejes",
            "Bridas",
            "Herramientas manuales",
            "Mecanismos"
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
  const [hoveredSubService, setHoveredSubService] = useState<SubService | null>(
    null
  );

  // Set default hovered sub-service when tab changes
  React.useEffect(() => {
    if (activeCategory.subServices.length > 0) {
      setHoveredSubService(activeCategory.subServices[0]);
    }
  }, [activeCategory]);

  return (
    <div className="w-full bg-white rounded-xl border border-border shadow-2xl overflow-hidden h-[550px]">
      <div className="flex h-full">
        {/* Column 1: Categories (Sidebar) */}
        <div className="w-64 border-r border-border bg-muted/30 py-4 flex flex-col shrink-0">
          {serviceCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveTab(category.id)}
              onMouseEnter={() => setActiveTab(category.id)}
              className={`w-full px-6 py-4 text-left transition-all duration-200 flex items-center justify-between group ${
                activeTab === category.id
                  ? "bg-white border-l-[4px] border-primary text-foreground font-semibold"
                  : "text-muted-foreground hover:bg-white/60 border-l-[4px] border-transparent hover:text-foreground"
              }`}
            >
              <span className="text-sm">{category.name}</span>
              <ArrowRight
                className={`h-4 w-4 transition-all duration-200 ${
                  activeTab === category.id
                    ? "opacity-100 text-primary translate-x-0"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Column 2: Sub-services List */}
        <div className="w-72 border-r border-border bg-white py-6 overflow-y-auto shrink-0">
           <h3 className="px-6 text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              {activeCategory.name}
           </h3>
          <div className="flex flex-col">
            {activeCategory.subServices.map((service) => (
              <button
                key={service.title}
                onMouseEnter={() => setHoveredSubService(service)}
                className={`w-full px-6 py-4 text-left transition-colors duration-200 flex items-center gap-3 ${
                  hoveredSubService?.title === service.title
                    ? "bg-muted/50 text-foreground"
                    : "text-muted-foreground hover:bg-muted/20 hover:text-foreground"
                }`}
              >
                <div className={`shrink-0 ${hoveredSubService?.title === service.title ? "text-primary" : "text-muted-foreground"}`}>
                    {service.icon}
                </div>
                <span className="text-sm font-medium leading-tight">
                  {service.title}
                </span>
              </button>
            ))}
          </div>
        </div>

         {/* Column 3: Detail View (Dynamic) */}
        <div className="flex-1 bg-white p-8 relative overflow-hidden">
             <AnimatePresence mode="wait">
                {hoveredSubService && (
                    <motion.div
                        key={hoveredSubService.title}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.2 }}
                        className="h-full flex flex-col"
                    >
                         {/* Header with Icon and Title */}
                        <div className="flex items-center gap-4 mb-6">
                             <div className="p-3 rounded-xl bg-primary/10 text-primary">
                                {React.isValidElement(hoveredSubService.icon) && React.cloneElement(hoveredSubService.icon as React.ReactElement<any>, { className: "h-8 w-8" })}
                             </div>
                             <h2 className="text-2xl font-bold text-foreground max-w-md leading-tight">
                                {hoveredSubService.title}
                             </h2>
                        </div>
                        
                        {/* Description */}
                        <p className="text-base text-muted-foreground leading-relaxed mb-8 max-w-lg">
                            {hoveredSubService.description}
                        </p>

                         {/* Details List (Bullet points for Machining sections) */}
                         {/* We can dynamically render details if they exist, or just use generic features formatting */}
                         {/* For formatting 'details' array if present, otherwise just generic call to action */}
                         {(hoveredSubService.details) && (
                             <div className="grid grid-cols-2 gap-x-8 gap-y-2 mb-8">
                                {hoveredSubService.details.map((detail: string, idx: number) => (
                                    <div key={idx} className="flex items-center gap-2 text-sm text-foreground/80">
                                        <div className="h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                                        {detail}
                                    </div>
                                ))}
                             </div>
                         )}
                        
                        {/* CTA Button */}
                         <div className="mt-auto">
                            <a 
                                href={hoveredSubService.href}
                                className="inline-flex items-center justify-center px-6 py-2.5 bg-primary text-primary-foreground font-medium rounded-lg hover:bg-primary/90 transition-colors"
                            >
                                Más Información
                            </a>
                        </div>
                        
                        {/* Background Image Accent */}
                         <div className="absolute top-0 right-0 w-1/3 h-full opacity-[0.03] pointer-events-none">
                            {React.isValidElement(hoveredSubService.icon) && React.cloneElement(hoveredSubService.icon as React.ReactElement<any>, { className: "w-full h-full" })}
                         </div>

                    </motion.div>
                )}
             </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
