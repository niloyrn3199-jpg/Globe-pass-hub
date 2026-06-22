'use client'

import Link from 'next/link'
import { Home, ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-gray-50">
      <div className="container-custom text-center">
        <h1 className="text-8xl font-bold text-blue-600 mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-4">
          Page Not Found
        </h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="btn-primary inline-flex items-center gap-2">
            <Home className="w-5 h-5" /> Go Home
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" /> Go Back
          </button>
        </div>

        <div className="mt-12 max-w-lg mx-auto text-xs text-gray-500 leading-relaxed">
          <p>
            GlobePassHub is a private third-party service operated by OpenGov Services LLC. We are not affiliated with the Government of Canada.{' '}
            <Link href="/disclaimer" className="text-blue-600 hover:underline">View full disclaimer</Link>
            {' · '}
            <a
              href="https://www.canada.ca/en/immigration-refugees-citizenship/services/visit-canada/eta/apply.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline"
            >
              Apply directly at canada.ca
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
