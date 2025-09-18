import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'RateMaster - Valuation Made Simple',
  description: 'Choose the perfect plan for your land valuation needs',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <header className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-4">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-green-800">RateMaster</h1>
              </div>
              <nav className="hidden md:flex space-x-8">
                <a href="/" className="text-gray-600 hover:text-gray-900">Home</a>
                <a href="/about" className="text-gray-600 hover:text-gray-900">About</a>
                <a href="/features" className="text-gray-600 hover:text-gray-900">Features</a>
                <a href="/pricing" className="text-green-800 font-semibold">Pricing</a>
              </nav>
              <div className="flex items-center space-x-4">
                <button className="text-green-800 hover:text-green-900">Chat</button>
                <button className="bg-green-800 text-white px-4 py-2 rounded-lg hover:bg-green-900">
                  Sign Up
                </button>
              </div>
            </div>
          </div>
        </header>
        {children}
      </body>
    </html>
  )
}
