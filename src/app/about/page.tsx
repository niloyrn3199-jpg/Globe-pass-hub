import content from '@/data/CONTENT.json'
import type { Metadata } from 'next'
import { AlertTriangle, ExternalLink } from 'lucide-react'

export const metadata: Metadata = {
  title: `${content.about.title} - ${content.site.name}`,
  description: content.about.metaDescription,
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 md:py-16">
      <div className="container-custom">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-10">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              {content.about.title}
            </h1>
            <p className="text-gray-600 mb-8">A private third-party travel document assistance service</p>

            {/* Top-of-page disclosure */}
            <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 md:p-5 mb-8">
              <div className="flex gap-3">
                <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-900">
                  <p className="font-semibold mb-1">Not Affiliated with the Government of Canada</p>
                  <p className="leading-relaxed">
                    {content.disclaimer.shortBanner} You can apply directly through the official Government of Canada website at{' '}
                    <a
                      href={content.disclaimer.officialSiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 underline font-semibold hover:text-amber-700"
                    >
                      canada.ca <ExternalLink className="w-3 h-3" />
                    </a>{' '}
                    and pay only the CAD $7.00 government fee.
                  </p>
                </div>
              </div>
            </div>

            <div className="prose prose-gray max-w-none space-y-6">
              {content.about.sections.map((section, idx) => (
                <div key={idx}>
                  <h2 className="text-xl font-bold text-gray-900 mt-6 mb-3 first:mt-0">
                    {section.heading}
                  </h2>
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{section.body}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Have a Question?</h3>
              <p className="text-gray-600 mb-4">
                Our customer support team is available to answer questions about our optional assistance service.
              </p>
              <a
                href="/contact"
                className="inline-block btn-primary"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
