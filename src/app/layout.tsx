import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Iganga Parents SS - Quality Education Is Our Tradition',
  description: 'O & A Level Boarding & Day UNEB Center Iganga',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='en'>
      <body className='bg-white text-gray-900 antialiased overflow-x-hidden'>{children}</body>
    </html>
  )
}