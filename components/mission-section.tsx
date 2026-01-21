"use client"

import { motion } from "framer-motion"
import { Target, Compass } from "lucide-react"

export function MissionSection() {
  return (
    <section id="mission" className="py-24 bg-zinc-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start text-center md:text-left">
          
          {/* Main Statement */}
          <div className="lg:col-span-2 text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black uppercase text-[#0066CC] mb-6 tracking-tight">
              Nuestra Misión y Visión
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed font-medium">
              ASEC se compromete a garantizar el éxito de cualquier proyecto de nuestros clientes y socios. 
              Nuestro enfoque innovador y dedicación a la excelencia nos distinguen en la industria.
            </p>
          </div>

          {/* Vision */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="bg-white p-10 border border-gray-200 shadow-sm relative overflow-hidden group hover:border-[#0066CC] transition-colors"
          >
             <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-12 -mt-12 z-0 group-hover:bg-[#0066CC]/10 transition-colors" />
             <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-[#0066CC] text-white flex items-center justify-center rounded-full mb-6 shadow-lg shadow-blue-900/20">
                    <Compass className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black uppercase mb-4 text-black">VISIÓN</h3>
                <div className="h-1 w-12 bg-[#0066CC] mb-6" />
                <h4 className="font-bold text-gray-900 mb-2">Comprometidos con la excelencia</h4>
                <p className="text-gray-600 leading-relaxed">
                  Ser una empresa líder con presencia internacional en el campo de la ingeniería y la automatización. 
                  Manteniendo siempre nuestro código de ética y profesionalismo.
                </p>
             </div>
          </motion.div>

          {/* Mission */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white p-10 border border-gray-200 shadow-sm relative overflow-hidden group hover:border-[#0066CC] transition-colors"
          >
             <div className="absolute top-0 right-0 w-24 h-24 bg-gray-50 rounded-bl-full -mr-12 -mt-12 z-0 group-hover:bg-[#0066CC]/10 transition-colors" />
             <div className="relative z-10 flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-black text-white flex items-center justify-center rounded-full mb-6 shadow-lg">
                    <Target className="w-8 h-8" strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-black uppercase mb-4 text-black">MISIÓN</h3>
                 <div className="h-1 w-12 bg-black mb-6" />
                <h4 className="font-bold text-gray-900 mb-2">Soluciones integrales a la industria.</h4>
                <p className="text-gray-600 leading-relaxed">
                  Ofrecer soluciones en el campo de la ingeniería y la automatización. Continuamente ayudar a nuestros clientes 
                  a alcanzar sus objetivos proporcionando recursos óptimos para aumentar su productividad y rentabilidad.
                </p>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
