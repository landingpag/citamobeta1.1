import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Citamo - Tu negocio, a tiempo',
  description: 'La plataforma de agenda para cualquier negocio de servicios. Nail studios, pilates, consultorios, dentistas, crossfit, gyms y más.',
  keywords: ['agenda', 'citas', 'scheduling', 'negocio de servicios', 'salon software'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <head>
        <meta name="theme-color" content="#FF6B6B" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
      </head>
      <body>
        {children}
      </body>
    </html>
  )
}
