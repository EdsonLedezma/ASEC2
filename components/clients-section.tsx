"use client"

import { motion } from "framer-motion"

const clients = [
  { name: "Marposs", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/marposs.webp" },
  { name: "Gehring", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/gehring.webp" },
  { name: "Ford", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/ford.webp" },
  { name: "Gaindu", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Gaindu.webp" },
  { name: "Danobat", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Danobat.webp" },
  { name: "Comau", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Comau.webp" },
  { name: "Linamar", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Linamar.webp" },
  { name: "Hirata", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Hirata-1-1.webp" },
  // Duplicate for seamless loop
  { name: "Marposs", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/marposs.webp" },
  { name: "Gehring", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/gehring.webp" },
  { name: "Ford", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/ford.webp" },
  { name: "Gaindu", logo: "https://asecsolutions.com.mx/wp-content/uploads/2025/02/Gaindu.webp" },
]

export function ClientsSection() {
  return (
    <section className="py-0 bg-white border-y-2 border-black overflow-hidden relative">
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
      
      <div className="flex whitespace-nowrap py-12">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{
            repeat: Infinity,
            duration: 20,
            ease: "linear",
          }}
          className="flex items-center gap-24 pr-24"
        >
          {[...clients, ...clients].map((client, index) => (
            <div key={`${client.name}-${index}`} className="flex-shrink-0 group">
              <img
                src={client.logo}
                alt={client.name}
                className="h-10 w-auto object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 contrast-125"
              />
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute top-0 left-0 bg-black text-white px-2 py-1 text-[10px] font-mono tracking-widest">
        CONFIAN_EN_NOSOTROS
      </div>
    </section>
  )
}
