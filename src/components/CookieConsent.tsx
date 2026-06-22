'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Cookie, X } from 'lucide-react'

const STORAGE_KEY = 'gph_cookie_consent_v1'

type ConsentValue = 'accepted' | 'rejected' | 'customized'

interface ConsentRecord {
  status: ConsentValue
  analytics: boolean
  marketing: boolean
  functional: boolean
  timestamp: string
}

/**
 * Cookie consent banner. Required for GDPR/CCPA compliance, also
 * relevant to Google Ads "Trust & Safety" expectations for any site
 * that may serve users in the EU/UK/California.
 *
 * Stores consent decision in a first-party cookie (not localStorage) so
 * that server-side analytics gating can also read it. Falls back to a
 * regular cookie if document.cookie is available.
 */
export default function CookieConsent() {
  const [show, setShow] = useState(false)
  const [showCustomize, setShowCustomize] = useState(false)
  const [analytics, setAnalytics] = useState(false)
  const [marketing, setMarketing] = useState(false)
  const [functional, setFunctional] = useState(false)

  useEffect(() => {
    try {
      const cookies = document.cookie.split('; ').reduce<Record<string, string>>((acc, c) => {
        const [k, v] = c.split('=')
        if (k) acc[k] = v ?? ''
        return acc
      }, {})
      if (!cookies[STORAGE_KEY]) {
        setShow(true)
      }
    } catch {
      setShow(true)
    }
  }, [])

  const writeConsent = (record: ConsentRecord) => {
    try {
      const value = encodeURIComponent(JSON.stringify(record))
      // 12 months
      const maxAge = 60 * 60 * 24 * 365
      document.cookie = `${STORAGE_KEY}=${value}; Max-Age=${maxAge}; Path=/; SameSite=Lax`
    } catch {
      // ignore - banner stays hidden for this session
    }
  }

  const acceptAll = () => {
    writeConsent({
      status: 'accepted',
      analytics: true,
      marketing: true,
      functional: true,
      timestamp: new Date().toISOString(),
    })
    setShow(false)
  }

  const rejectAll = () => {
    writeConsent({
      status: 'rejected',
      analytics: false,
      marketing: false,
      functional: false,
      timestamp: new Date().toISOString(),
    })
    setShow(false)
  }

  const saveCustom = () => {
    writeConsent({
      status: 'customized',
      analytics,
      marketing,
      functional,
      timestamp: new Date().toISOString(),
    })
    setShow(false)
  }

  if (!show) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-consent-title"
      className="fixed bottom-0 inset-x-0 z-[100] bg-white border-t-2 border-blue-600 shadow-2xl"
    >
      <div className="container-custom py-5 md:py-6">
        {!showCustomize ? (
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex-1 flex items-start gap-3">
              <Cookie className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h2 id="cookie-consent-title" className="font-semibold text-gray-900 mb-1">
                  We value your privacy
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                  We use cookies to operate our website, analyze how it&apos;s used, and improve our service. Essential cookies are always on. You can accept all, reject non-essential cookies, or choose which categories to allow. See our{' '}
                  <Link href="/cookie-policy" className="text-blue-600 underline hover:text-blue-700">
                    Cookie Policy
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy-policy" className="text-blue-600 underline hover:text-blue-700">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 lg:flex-nowrap lg:flex-shrink-0">
              <button
                onClick={() => setShowCustomize(true)}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Customize
              </button>
              <button
                onClick={rejectAll}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={acceptAll}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex items-start justify-between mb-4">
              <h2 className="font-semibold text-gray-900 text-lg">Cookie Preferences</h2>
              <button
                onClick={() => setShowCustomize(false)}
                aria-label="Close cookie preferences"
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3 mb-5">
              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-not-allowed opacity-90">
                <input type="checkbox" checked disabled className="mt-1" />
                <div>
                  <p className="font-medium text-gray-900 text-sm">Strictly Necessary (Always Active)</p>
                  <p className="text-xs text-gray-600">Required for the website to function. Cannot be disabled.</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="checkbox"
                  checked={analytics}
                  onChange={(e) => setAnalytics(e.target.checked)}
                  className="mt-1"
                />
                <div>
                  <p className="font-medium text-gray-900 text-sm">Analytics</p>
                  <p className="text-xs text-gray-600">Helps us understand how visitors use our site so we can improve it.</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="checkbox"
                  checked={functional}
                  onChange={(e) => setFunctional(e.target.checked)}
                  className="mt-1"
                />
                <div>
                  <p className="font-medium text-gray-900 text-sm">Functional</p>
                  <p className="text-xs text-gray-600">Enables enhanced features and personalization (e.g., saving your language preference).</p>
                </div>
              </label>
              <label className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100">
                <input
                  type="checkbox"
                  checked={marketing}
                  onChange={(e) => setMarketing(e.target.checked)}
                  className="mt-1"
                />
                <div>
                  <p className="font-medium text-gray-900 text-sm">Marketing</p>
                  <p className="text-xs text-gray-600">Used by advertising partners for conversion tracking and remarketing.</p>
                </div>
              </label>
            </div>
            <div className="flex flex-wrap gap-2 justify-end">
              <button
                onClick={rejectAll}
                className="px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
              >
                Reject Non-Essential
              </button>
              <button
                onClick={saveCustom}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
