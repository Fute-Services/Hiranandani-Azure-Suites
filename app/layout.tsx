import type { Metadata } from 'next'
import { Cinzel, Cormorant_Garamond, Jost, Outfit } from 'next/font/google'
import './globals.css'

// Prototype typography (Cormorant Garamond + Jost); Cinzel + Outfit for Project Info / Legacy, as on Hiranandani Sands Alibaug.
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-cormorant' })
const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost' })
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-cinzel' })
const outfit = Outfit({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-outfit' })

export const metadata: Metadata = { title: 'Azure Bay | Hiranandani Sands, Alibaug' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${cinzel.variable} ${outfit.variable}`}>
      <body>{children}</body>
    </html>
  )
}
