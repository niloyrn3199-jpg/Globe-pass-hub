import Link from 'next/link'
import { CheckCircle, Mail, Clock, ArrowRight, AlertTriangle, ExternalLink } from 'lucide-react'
import content from '@/data/CONTENT.json'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Application Submitted - GlobePassHub',
  description: 'Your Canada eTA application has been successfully submitted.',
  robots: { index: false, follow: false },
}

export default function ThankYouPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-br from-blue-50 to-white py-16">
      <div className="container-custom">
        <div className="max-w-2xl mx-auto text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-8 animate-scale-in">
            <CheckCircle className="w-12 h-12 text-green-500" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in">
            {content.thankYou.title}
          </h1>

          <p className="text-lg text-gray-600 mb-8 animate-fade-in">
            {content.thankYou.message}
          </p>

          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 mb-8 text-left animate-slide-up">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">What Happens Next?</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">1</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Application Review</h3>
                  <p className="text-sm text-gray-600">Our team will review your application for accuracy and completeness.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">2</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Submission to Authorities</h3>
                  <p className="text-sm text-gray-600">We will submit your application to the official government system.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                  <span className="text-blue-600 font-semibold">3</span>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">Receive Your eTA</h3>
                  <p className="text-sm text-gray-600">Once approved, you will receive your eTA via email.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-8 animate-fade-in">
            <div className="bg-blue-50 rounded-xl p-5 text-left">
              <Mail className="w-6 h-6 text-blue-600 mb-3" />
              <h3 className="font-medium text-gray-900 mb-1">Check Your Email</h3>
              <p className="text-sm text-gray-600">You will receive a confirmation email with your application details.</p>
            </div>
            <div className="bg-green-50 rounded-xl p-5 text-left">
              <Clock className="w-6 h-6 text-green-600 mb-3" />
              <h3 className="font-medium text-gray-900 mb-1">Processing Time</h3>
              <p className="text-sm text-gray-600">Processing times vary based on your selected service level.</p>
            </div>
          </div>

          <Link href={content.thankYou.cta.href} className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
            {content.thankYou.cta.text} <ArrowRight className="w-5 h-5" />
          </Link>

          <p className="mt-8 text-sm text-gray-500">
            Questions? Contact us at{' '}
            <a href={`mailto:${content.contact.email}`} className="text-blue-600 hover:underline">{content.contact.email}</a>
          </p>

          {/* Compliance disclosure */}
          <div className="mt-10 bg-amber-50 border-2 border-amber-300 rounded-xl p-5 text-left">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900 leading-relaxed">
                <p className="font-semibold mb-1">Reminder: Private Service Disclosure</p>
                <p className="mb-2">
                  GlobePassHub is a private third-party service operated by OpenGov Services LLC. We are <strong>not</strong> affiliated with the Government of Canada. The official Government of Canada eTA fee of CAD $7.00 will be paid to the Government of Canada on your behalf as part of submitting your application. Our remaining service fee covers our optional review and submission assistance.
                </p>
                <a
                  href={content.disclaimer.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 underline font-semibold hover:text-amber-700"
                >
                  Official Government of Canada eTA site <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
