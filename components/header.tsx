"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronDown, Phone, Mail, Menu, X, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { MegaMenuDropdown } from "./mega-menu"
import { MobileMenu } from "./mobile-menu"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("automation-control")
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleMouseEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setIsServicesOpen(true)
  }

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setIsServicesOpen(false)
    }, 150)
  }

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  return (
    <>
      {/* Top Bar */}
      <div className="hidden lg:block bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-8 py-2.5 flex justify-between items-center">
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <a
              href="tel:+526141234567"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>+52 614 123 4567</span>
            </a>
            <a
              href="mailto:info@asecsolutions.mx"
              className="flex items-center gap-2 hover:text-foreground transition-colors"
            >
              <Mail className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>info@asecsolutions.mx</span>
            </a>
          </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>Chihuahua, México</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/98 backdrop-blur-md shadow-sm border-b border-border"
            : "bg-white"
        }`}
      >
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <a href="/" className="flex items-center">
              <Image
                src="https://asecsolutions.danielherrera.marketing/wp-content/uploads/2024/01/logo-white-e1763274037618.png"
                alt="ASEC Solutions"
                width={160}
                height={50}
                className="h-12 w-auto invert"
                priority
              />
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              <a
                href="#"
                className="px-4 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors"
              >
                Inicio
              </a>
              <a
                href="#about"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Nosotros
              </a>

              {/* Services Dropdown */}
              <div
                className="relative"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  className={`px-4 py-2 text-sm font-medium flex items-center gap-1.5 transition-colors ${
                    isServicesOpen
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  Servicios
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isServicesOpen ? "rotate-180" : ""
                    }`}
                    strokeWidth={1.5}
                  />
                </button>

                <AnimatePresence>
                  {isServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.98 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-6"
                      style={{ width: "1100px", maxWidth: "90vw" }}
                    >
                      <div className="bg-white/95 backdrop-blur-2xl rounded-2xl shadow-2xl shadow-black/10 border border-white/20 overflow-hidden ring-1 ring-black/5">
                        <MegaMenuDropdown activeTab={activeTab} setActiveTab={setActiveTab} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="#projects"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Proyectos
              </a>
              <a
                href="#contact"
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Contacto
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center">
              <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 rounded-lg">
                Cotizar Ahora
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:bg-muted rounded-lg transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" strokeWidth={1.5} />
              ) : (
                <Menu className="h-6 w-6" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu onClose={() => setIsMobileMenuOpen(false)} />
        )}
      </AnimatePresence>
    </>
  )
}
