import type React from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import "./globals.css"
import { Orbitron } from "next/font/google"
import localFont from 'next/font/local';


const orbitron = Orbitron({ subsets: ["latin"] })
const myCustomFont = localFont({
  src: '../public/fonts/HitmarkerNormal-Black.woff2', // path to the local font file
  weight: '200',
  style: 'normal',
  variable: '--font-mycustom',
});

export const metadata = {
  title: "Ace Esports",
  description: "Your ultimate gaming tournament platform",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${myCustomFont.className}`} style={{ letterSpacing: "1.5px",  fontWeight: "200" }}>
        <Navbar />
        <div className="pt-15 bg-black">
          {children}
        </div>
        <div className={orbitron.className}>
        <Footer />
        </div>
   
      </body>
    </html>
  )
}

