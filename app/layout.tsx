import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import Link from 'next/link'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Fiona Chiang',
  description: 'Software engineer portfolio and blog',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-950 text-white min-h-screen`}>
        <nav className="fixed top-0 w-full bg-gray-950/90 backdrop-blur border-b border-gray-800 z-10">
          <div className="max-w-3xl mx-auto px-6 py-4 flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              About
            </Link>
            <Link href="/projects" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Projects
            </Link>
            <Link href="/blog" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Blog
            </Link>
            <Link href="/resume" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">
              Resume
            </Link>
          </div>
        </nav>
        <main className="max-w-3xl mx-auto px-6 pt-24 pb-16">
          {children}
        </main>
      </body>
    </html>
  )
}
