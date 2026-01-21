import React from "react"
import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { Sidebar } from "@/components/sidebar"

const _montserrat = Montserrat({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"] });
const _inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'ASEC Solutions | Industrial Engineering Excellence',
  description: 'Premier industrial automation, CNC machining, and mechanical design services from Chihuahua. Engineering solutions that drive manufacturing excellence.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased bg-white text-black selection:bg-[#0066CC] selection:text-white`}>
        <div className="flex min-h-screen">
          <Sidebar />
          <main className="flex-1 lg:pl-[280px] w-full">
            {children}
          </main>
        </div>
        <Analytics />
      </body>
    </html>
  )
}
