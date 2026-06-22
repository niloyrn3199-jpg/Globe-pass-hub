'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Globe } from 'lucide-react'
import content from '@/data/CONTENT.json'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 md:h-20">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.svg"
              alt={`${content.site.name} Logo`}
              width={200}
              height={50}
              className="h-10 w-auto"
              priority
            />
            <span className="hidden sm:inline-block text-[10px] md:text-xs text-gray-500 leading-tight max-w-[180px] md:max-w-none border-l border-gray-300 pl-2 ml-1">
              A private service of<br className="hidden md:inline" />{' '}
              <span className="font-medium text-gray-700">{content.site.legalEntity}</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7">
            {content.navigation.main.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-gray-700 font-medium hover:text-blue-600 transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex items-center gap-2 text-gray-600">
              <Globe className="w-4 h-4" />
              <span className="text-sm font-medium">EN</span>
            </div>
          </div>

          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col gap-1">
              {content.navigation.main.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-gray-700 font-medium hover:text-blue-600 transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/disclaimer"
                className="text-amber-700 font-medium hover:text-amber-800 transition-colors py-2 border-t border-gray-100 mt-2 pt-3"
                onClick={() => setIsMenuOpen(false)}
              >
                Disclaimer
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
