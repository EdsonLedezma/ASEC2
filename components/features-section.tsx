"use client"

import { motion } from "framer-motion"
import { Award, Cpu, Handshake } from "lucide-react"

const features = [
  {
    icon: Award,
    title: "Experiencia y conocimiento especializado",
    code: "EXP-SPI",
    description: "Nuestros ingenieros están altamente capacitados y cuentan con amplia experiencia en diversas industrias para ofrecer soluciones de automatización personalizadas que se adaptan a las necesidades específicas de cada cliente.",
  },
  {
    icon: Cpu,
    title: "Tecnología de vanguardia",
    code: "TEC-VAN",
    description: "En ASEC no solo invertimos en mejorar las competencias de nuestro personal sino en el equipamiento más eficiente y de vanguardia. Esto nos permite garantizar la calidad y confiabilidad de nuestras soluciones.",
  },
  {
    icon: Handshake,
    title: "Compromiso con el éxito",
    code: "COM-EXT",
    description: "Construimos relaciones con nuestros clientes basadas en el compromiso con su éxito, entender sus necesidades y ofrecerle soluciones que impulsen su crecimiento y rentabilidad.",
  },
]

export function FeaturesSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Circuit Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
         <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="black" strokeWidth="1"/>
         </pattern>
         <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="mb-16 border-l-4 border-[#0066CC] pl-6">
           <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">Nuestras Ventajas Competitivas</h2>
           <p className="font-mono text-xs text-gray-500">VENTAJAS DEL SISTEMA // VERIFICACIÓN DE MÓDULOS</p>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-t border-l border-black">
          {features.map((feature, index) => (
            <motion.div
              key={feature.code}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group relative p-8 border-r border-b border-black hover:bg-[#0066CC] transition-colors duration-300"
            >
              {/* Corner Marker */}
              <div className="absolute top-0 right-0 p-1">
                  <div className="w-2 h-2 bg-black group-hover:bg-white transition-colors" />
              </div>

              <div className="mb-6 flex justify-between items-start">
                 <feature.icon className="w-8 h-8 text-[#0066CC] group-hover:text-white transition-colors" strokeWidth={1.5} />
                 <span className="font-mono text-[10px] text-gray-400 group-hover:text-white/70">{feature.code}</span>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-white transition-colors uppercase tracking-tight">
                {feature.title}
              </h3>
              
              <p className="text-sm text-gray-600 group-hover:text-white/90 leading-relaxed font-medium">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
