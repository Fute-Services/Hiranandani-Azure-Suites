import type { Metadata } from 'next'
import { Cinzel, Cormorant_Garamond, Instrument_Sans, Jost, Marcellus, Outfit } from 'next/font/google'
import './globals.css'

// Prototype typography (Cormorant Garamond + Jost); Cinzel + Outfit for Project Info / Legacy, as on Hiranandani Sands Alibaug.
const cormorant = Cormorant_Garamond({ subsets: ['latin'], weight: ['400', '500'], style: ['normal', 'italic'], variable: '--font-cormorant' })
const jost = Jost({ subsets: ['latin'], weight: ['300', '400', '500'], variable: '--font-jost' })
const cinzel = Cinzel({ subsets: ['latin'], weight: ['400', '700'], variable: '--font-cinzel' })
const outfit = Outfit({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-outfit' })
// Header, side rails and Back to Home, as on the Villa interface.
const marcellus = Marcellus({ subsets: ['latin'], weight: '400', variable: '--font-marcellus' })
const instrument = Instrument_Sans({ subsets: ['latin'], weight: '600', variable: '--font-instrument' })

export const metadata: Metadata = { title: 'Azure Bay | Hiranandani Sands, Alibaug' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} ${cinzel.variable} ${outfit.variable} ${marcellus.variable} ${instrument.variable}`}>
      <body>{children}</body>
    </html>
  )
}
