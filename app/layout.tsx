import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aarav & Diya Wedding',
  description: 'Join us in celebrating the union of Aarav & Diya — December 12, 2026, Udaipur, Rajasthan',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
