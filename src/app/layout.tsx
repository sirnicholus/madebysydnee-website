import type { Metadata } from 'next'
import localFont from 'next/font/local'
import type { ReactNode } from 'react'
import { SiteHeader } from '../SiteHeader'
import { SiteFooter } from '../Editorial'
import '../site.css'

const anton = localFont({ src: '../../node_modules/@fontsource/anton/files/anton-latin-400-normal.woff2', variable: '--studio-display', display: 'swap' })
const manrope = localFont({ src: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2', variable: '--studio-body', weight: '200 800', display: 'swap' })

export const metadata: Metadata = {
  title: { default: 'MADEBYSYDNEE — Fix Your Crown', template: '%s | MADEBYSYDNEE' },
  icons: { icon: '/crown.svg' },
}

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={`${anton.variable} ${manrope.variable}`}>
    <body>
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </body>
  </html>
}
