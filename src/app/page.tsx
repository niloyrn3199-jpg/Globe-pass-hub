import Image from 'next/image'
import Link from 'next/link'
import { FileText, Upload, Mail, Quote, AlertCircle, ExternalLink, Info } from 'lucide-react'
import FAQAccordion from '@/components/FAQAccordion'
import content from '@/data/CONTENT.json'

const stepIcons = [FileText, Upload, Mail]

export default function HomePage() {
  const { hero, howItWorks, stats, whyChooseUs, faq, testimonials } = content.home
  const { disclaimer, site } = content

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-200 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center py-16 md:py-24 lg:py-32">
            <div className="text-center lg:text-left animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                {hero.title}
              </h1>
              <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {hero.description}
              </p>
              <Link href={hero.cta.href} className="btn-primary inline-flex">
                {hero.cta.text}
              </Link>

              {/* Compliance disclaimer - made visible, no longer hidden in tiny gray text */}
              <div className="mt-8 p-4 bg-amber-50 border-l-4 border-amber-400 rounded-r-lg max-w-2xl mx-auto lg:mx-0 text-left">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs md:text-sm text-amber-900 leading-relaxed">
                    <span className="font-semibold">Disclaimer:</span> {hero.disclaimer}
                  </p>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block animate-slide-up">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/hero-passport.svg"
                  alt="Passport and travel documents"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-blue-600 rounded-2xl -z-10" />
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-cyan-400 rounded-full -z-10 opacity-60" />
            </div>
          </div>
        </div>
      </section>

      {/* Government Affiliation & Official Site Disclosure */}
      <section className="py-10 md:py-12 bg-white border-b border-gray-100">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto bg-blue-50 border-2 border-blue-200 rounded-2xl p-6 md:p-8">
            <div className="flex items-start gap-3 md:gap-4">
              <Info className="w-6 h-6 md:w-7 md:h-7 text-blue-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <div className="space-y-3 text-sm md:text-base">
                <h2 className="font-bold text-gray-900 text-base md:text-lg">
                  Important: This is a private service, not a government website
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  <span className="font-semibold">{site.name}</span> (operated by{' '}
                  <span className="font-semibold">{site.legalEntity}</span>) is an independent,
                  private third-party assistance service. We are{' '}
                  <span className="font-bold underline">not affiliated</span> with the Government
                  of Canada, Immigration, Refugees and Citizenship Canada (IRCC), or any other
                  government agency.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  {disclaimer.feeBreakdownNote}
                </p>
                <div className="pt-1">
                  <a
                    href={disclaimer.officialSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-blue-700 font-semibold hover:text-blue-900 underline"
                  >
                    Apply directly through the official Government of Canada eTA website
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12 md:mb-16">
            <p className="section-label">{howItWorks.sectionLabel}</p>
            <h2 className="section-title">{howItWorks.title}</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {howItWorks.steps.map((step, index) => {
              const Icon = stepIcons[index]
              return (
                <div key={index} className="card text-center group">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8" />
                  </div>
                  <p className="text-sm font-semibold text-blue-600 mb-2">{step.step}</p>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Stats + Why Choose Us */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-0 w-64 h-64 bg-blue-600 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-cyan-500 rounded-full blur-3xl opacity-20" />
        </div>

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="/images/visa-image.svg"
                  alt="Visa approval"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-8">
                  <div className="text-center">
                    <p className="text-6xl md:text-7xl font-bold text-white mb-2">{stats.successRate}</p>
                    <p className="text-xl font-semibold text-blue-300">{stats.label}</p>
                    <p className="text-xs text-blue-200/80 mt-2 max-w-xs mx-auto leading-relaxed">
                      Based on internal records of applications we have submitted on behalf of clients. Approval is determined solely by the Government of Canada.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <p className="text-blue-300 font-semibold text-sm uppercase tracking-wider mb-3">
                {whyChooseUs.sectionLabel}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 leading-tight">
                {whyChooseUs.title}
              </h2>
              <p className="text-blue-100 text-lg mb-4 leading-relaxed">
                {whyChooseUs.description1}
              </p>
              <p className="text-blue-200 leading-relaxed">
                {whyChooseUs.description2}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="section-label">{faq.sectionLabel}</p>
            <h2 className="section-title">{faq.title}</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={faq.items} />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="card relative">
                <div className="absolute top-6 right-6 text-blue-100">
                  <Quote className="w-12 h-12" />
                </div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-bold text-xl">
                    {testimonial.name.charAt(0)}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
                </div>
                <p className="text-gray-600 leading-relaxed relative z-10">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-xs text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Testimonials reflect the personal experiences of individual customers. Results, processing times, and outcomes vary based on individual circumstances and decisions made by the Government of Canada, which are outside our control.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Application?
          </h2>
          <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
            Begin your Canada eTA application today with our simple, secure process.
          </p>
          <Link
            href="/canada-eta-application"
            className="inline-flex items-center justify-center px-10 py-4 text-lg font-semibold text-blue-600 bg-white rounded-lg shadow-lg hover:bg-blue-50 transform hover:-translate-y-0.5 transition-all duration-200"
          >
            Start Now
          </Link>
          <p className="mt-6 text-blue-100 text-sm max-w-2xl mx-auto leading-relaxed">
            Or apply directly with the Government of Canada at{' '}
            <a
              href={disclaimer.officialSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white font-medium"
            >
              canada.ca
            </a>
            {' '}for the CAD $7.00 government fee only.
          </p>
        </div>
      </section>
    </>
  )
}
