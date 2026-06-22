import Link from 'next/link'
import { AlertTriangle } from 'lucide-react'
import content from '@/data/CONTENT.json'

/**
 * Government affiliation disclaimer banner.
 * Renders at the very top of every page above the header so that the
 * "we are not a government website" disclosure is visible above the fold,
 * which is required by Google Ads policies for travel document
 * assistance services.
 */
export default function DisclaimerBanner() {
  return (
    <div
      role="region"
      aria-label="Important disclaimer"
      className="bg-amber-50 border-b-2 border-amber-400 text-amber-900"
    >
      <div className="container-custom py-2.5 md:py-3">
        <div className="flex items-start gap-2.5 text-xs md:text-sm leading-snug">
          <AlertTriangle
            className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 mt-0.5 text-amber-600"
            aria-hidden="true"
          />
          <p>
            <span className="font-bold">Important:</span>{' '}
            {content.disclaimer.shortBanner}{' '}
            <Link
              href="/disclaimer"
              className="underline font-semibold hover:text-amber-700"
            >
              Read full disclaimer
            </Link>
            {' · '}
            <a
              href={content.disclaimer.officialSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold hover:text-amber-700"
            >
              Apply directly at canada.ca
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
