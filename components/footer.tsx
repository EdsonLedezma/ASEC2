"use client"

import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-zinc-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Column 1: Logo */}
          <div className="flex flex-col">
            <a href="/" className="mb-6">
              <Image
                src="https://asecsolutions.danielherrera.marketing/wp-content/uploads/2024/01/logo-white-e1763274037618.png"
                alt="ASEC Solutions"
                width={200}
                height={60}
                className="w-48 h-auto"
              />
            </a>
          </div>

          {/* Column 2: Contact Info */}
          <div>
            <div className="mb-8">
              <h4 className="text-white font-semibold mb-2">Tel:</h4>
              <p className="text-white/80 text-sm hover:text-white transition-colors">
                <a href="tel:+526145497096">+52 6145497096</a>
              </p>
              <p className="text-white/80 text-sm hover:text-white transition-colors">
                <a href="tel:+526141604110">+52 6141604110</a>
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-semibold mb-2">Dirección:</h4>
              <p className="text-white/80 text-sm leading-relaxed">
                C. Mercurio 3700, Reforma, 31106<br />
                Chihuahua, Chih, México.
              </p>
            </div>
          </div>

          {/* Column 3: Links */}
          <div>
            <ul className="space-y-3">
              {[
                { label: "Automatización Industrial", href: "#automation" },
                { label: "Puesta en Marcha de Equipo Industrial", href: "#startup" },
                { label: "Diseño Mecánico y Maquinados Industriales", href: "#design" },
                { label: "Nosotros", href: "#about" },
                { label: "Casos de Éxito", href: "#case-studies" },
                { label: "Bolsa de trabajo", href: "#careers" },
                { label: "Política de privacidad", href: "#privacy" },
                { label: "Política de Cookies", href: "#cookies" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/80 text-sm hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Google Map */}
          <div className="h-full min-h-[200px] w-full bg-white/5 rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.5678!2d-106.0806553!3d28.6699895!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86ea4376f6b2ab05%3A0x4c93436e05a8cadd!2sASEC%20%7C%20Maquinados%20Industriales%20CNC%2C%20Automatizaci%C3%B3n%20Industrial%20y%20Dise%C3%B1o%20de%20Fixturas%20Industriales..!5e0!3m2!1sen!2smx"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "200px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </footer>
  )
}
