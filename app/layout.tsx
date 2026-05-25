import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MAULA ECOSYSTEM',
  description: 'Global Digital Infrastructure Interface',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
