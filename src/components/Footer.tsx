import Link from 'next/link'
import Image from 'next/image'
import { AlertTriangle, ExternalLink } from 'lucide-react'
import content from '@/data/CONTENT.json'

export default function Footer() {
  const { site, contact, navigation, disclaimer } = content

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Prominent compliance disclaimer block */}
      <div className="bg-amber-50 border-b-4 border-amber-500 text-amber-900">
        <div className="container-custom py-6 md:py-8">
          <div className="flex items-start gap-3 md:gap-4">
            <AlertTriangle
              className="w-6 h-6 md:w-7 md:h-7 flex-shrink-0 text-amber-600 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-2 text-sm md:text-base leading-relaxed">
              <p className="font-bold uppercase tracking-wide text-xs md:text-sm">
                Important Notice — Please Read
              </p>
              <p>
                <span className="font-bold">{site.name}</span> (operated by{' '}
                <span className="font-bold">{site.legalEntity}</span>) is a private
                third-party service provider. We are <span className="font-bold underline">NOT</span>{' '}
                affiliated with, endorsed by, or connected to the Government of Canada,
                Immigration, Refugees and Citizenship Canada (IRCC), or any other
                government agency.
              </p>
              <p>
                {disclaimer.officialSiteText}{' '}
                <a
                  href={disclaimer.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold underline hover:text-amber-700 inline-flex items-center gap-1"
                >
                  canada.ca
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>{' '}
                — the official Government of Canada eTA fee is CAD $7.00 per applicant.
                Our fees include this government fee plus our optional service fee.
              </p>
              <p className="text-xs md:text-sm pt-1">
                <Link href="/disclaimer" className="underline font-semibold hover:text-amber-700">
                  Read full disclaimer
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-10">
          <div className="space-y-4 md:col-span-1">
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.svg"
                alt={`${site.name} Logo`}
                width={200}
                height={50}
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Independent private third-party assistance service for Canada eTA applications.
            </p>
            <p className="text-gray-500 text-xs leading-relaxed">
              A private service of {site.legalEntity}. Not a government website.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">Company</h3>
            <ul className="space-y-2.5">
              {navigation.support.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={disclaimer.officialSiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors text-sm inline-flex items-center gap-1"
                >
                  Official Government of Canada eTA{' '}
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">Legal &amp; Policies</h3>
            <ul className="space-y-2.5">
              {navigation.policies.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-gray-400 hover:text-white transition-colors text-sm"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-4">Contact</h3>
            <div className="space-y-3.5 text-sm">
              <div>
                <p className="text-gray-500 font-medium mb-1 text-xs uppercase tracking-wide">
                  Mailing Address
                </p>
                <address className="not-italic text-gray-400 leading-relaxed">
                  {site.legalEntity}
                  <br />
                  {contact.address.line1}
                  <br />
                  {contact.address.line2}
                  <br />
                  {contact.address.city}, {contact.address.state} {contact.address.zip}
                  <br />
                  United States
                </address>
              </div>
              <div>
                <p className="text-gray-500 font-medium mb-1 text-xs uppercase tracking-wide">Email</p>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-gray-400 hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <p className="text-gray-500 font-medium mb-1 text-xs uppercase tracking-wide">
                  Support Hours
                </p>
                <p className="text-gray-400 text-xs leading-relaxed">{contact.supportHours}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-gray-800">
          <div className="flex flex-wrap justify-center gap-6 mb-8">
            <div className="bg-white/10 rounded-lg px-4 py-2">
              <Image
                src="/images/secure-payment.svg"
                alt="Secure Payment"
                width={150}
                height={50}
                className="h-10 w-auto"
              />
            </div>
            <div className="bg-white/10 rounded-lg px-4 py-2">
              <Image
                src="/images/ssl-secure.svg"
                alt="SSL Secure Connection"
                width={150}
                height={60}
                className="h-10 w-auto"
              />
            </div>
          </div>
          <div className="text-center space-y-2">
            <p className="text-gray-500 text-sm">{site.copyright}</p>
            <p className="text-gray-600 text-xs leading-relaxed max-w-3xl mx-auto">
              {site.legalEntity} is a limited liability company registered in the State of
              New Mexico, United States. {site.name} is a brand name used by{' '}
              {site.legalEntity}. This website is not affiliated with the Government of
              Canada or any other government agency.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
