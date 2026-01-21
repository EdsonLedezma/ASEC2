"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ChevronDown, Phone, Mail, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { serviceCategories } from "./mega-menu"

interface MobileMenuProps {
  onClose: () => void
}

export function MobileMenu({ onClose }: MobileMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      transition={{ duration: 0.2 }}
      className="lg:hidden fixed inset-x-0 top-20 bg-white border-b border-border shadow-xl z-40 overflow-hidden"
    >
      <div className="max-h-[calc(100vh-5rem)] overflow-y-auto">
        <nav className="p-6 space-y-1">
          <a
            href="#"
            onClick={onClose}
            className="block py-3 px-2 text-foreground font-medium border-b border-border"
          >
            Home
          </a>
          <a
            href="#about"
            onClick={onClose}
            className="block py-3 px-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border"
          >
            About
          </a>

          {/* Services Accordion */}
          <div className="border-b border-border">
            <button
              onClick={() =>
                setExpandedCategory(
                  expandedCategory === "services" ? null : "services"
                )
              }
              className="w-full flex items-center justify-between py-3 px-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  expandedCategory === "services" ? "rotate-180" : ""
                }`}
                strokeWidth={1.5}
              />
            </button>

            {expandedCategory === "services" && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="pb-4 space-y-4"
              >
                {serviceCategories.map((category) => (
                  <div key={category.id}>
                    <h4 className="text-sm font-semibold text-foreground mb-2 px-2">
                      {category.name}
                    </h4>
                    <div className="space-y-1">
                      {category.subServices.map((service) => (
                        <a
                          key={service.title}
                          href={service.href}
                          onClick={onClose}
                          className="flex items-center gap-3 px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                        >
                          <span className="text-primary">{service.icon}</span>
                          <span>{service.title}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </div>

          <a
            href="#projects"
            onClick={onClose}
            className="block py-3 px-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border"
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={onClose}
            className="block py-3 px-2 text-muted-foreground hover:text-foreground transition-colors border-b border-border"
          >
            Contact
          </a>
        </nav>

        {/* Contact Info */}
        <div className="p-6 bg-muted space-y-3">
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Phone className="h-4 w-4 text-primary" strokeWidth={1.5} />
            <a href="tel:+526141234567">+52 614 123 4567</a>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <Mail className="h-4 w-4 text-primary" strokeWidth={1.5} />
            <a href="mailto:info@asecsolutions.mx">info@asecsolutions.mx</a>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" strokeWidth={1.5} />
            <span>Chihuahua, Mexico</span>
          </div>
          <Button
            onClick={onClose}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium mt-4 rounded-lg"
          >
            Get a Quote
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
