'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, ChevronLeft, Check, Shield, Clock, Headphones, AlertTriangle, ExternalLink, Info } from 'lucide-react'
import { clsx } from 'clsx'
import content from '@/data/CONTENT.json'

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  nationality: string
  passportNumber: string
  passportExpiry: string
  passportCountry: string
  purposeOfTravel: string
  arrivalDate: string
  departureDate: string
  processingSpeed: string
}

const initialFormData: FormData = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  nationality: '',
  passportNumber: '',
  passportExpiry: '',
  passportCountry: '',
  purposeOfTravel: '',
  arrivalDate: '',
  departureDate: '',
  processingSpeed: 'standard',
}

const steps = [
  { id: 1, name: 'Personal Info' },
  { id: 2, name: 'Passport' },
  { id: 3, name: 'Travel' },
  { id: 4, name: 'Review' },
]

const processingOptions = [
  { id: 'standard', name: 'Standard Processing', time: '3-5 business days', price: '$49.99' },
  { id: 'express', name: 'Express Processing', time: '24-48 hours', price: '$79.99' },
  { id: 'rush', name: 'Rush Processing', time: '12-24 hours', price: '$99.99' },
]

const nationalities = [
  'United States', 'United Kingdom', 'Australia', 'Germany', 'France',
  'Spain', 'Italy', 'Netherlands', 'Belgium', 'Sweden', 'Norway',
  'Denmark', 'Finland', 'Ireland', 'New Zealand', 'Japan', 'South Korea',
  'Singapore', 'Hong Kong', 'Taiwan', 'Other'
]

export default function ApplicationPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>(initialFormData)
  const [errors, setErrors] = useState<Partial<FormData>>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [acknowledgement, setAcknowledgement] = useState(false)
  const [acknowledgementError, setAcknowledgementError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Partial<FormData> = {}

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'Required'
      if (!formData.lastName.trim()) newErrors.lastName = 'Required'
      if (!formData.email.trim()) newErrors.email = 'Required'
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email'
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Required'
      if (!formData.nationality) newErrors.nationality = 'Required'
    }

    if (step === 2) {
      if (!formData.passportNumber.trim()) newErrors.passportNumber = 'Required'
      if (!formData.passportExpiry) newErrors.passportExpiry = 'Required'
      if (!formData.passportCountry) newErrors.passportCountry = 'Required'
    }

    if (step === 3) {
      if (!formData.purposeOfTravel) newErrors.purposeOfTravel = 'Required'
      if (!formData.arrivalDate) newErrors.arrivalDate = 'Required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, 4))
    }
  }

  const handleBack = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateStep(currentStep)) return
    if (!acknowledgement) {
      setAcknowledgementError('You must acknowledge the disclosure to submit the application.')
      return
    }
    setAcknowledgementError('')

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        router.push('/thank-you')
      } else {
        alert('Error submitting application. Please try again.')
      }
    } catch {
      alert('Error submitting application. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const selectedProcessing = processingOptions.find(p => p.id === formData.processingSpeed)

  return (
    <div className="min-h-screen bg-gray-50 py-8 md:py-12">
      <div className="container-custom">
        {/* Government affiliation disclaimer at top of page */}
        <div className="max-w-3xl mx-auto mb-6">
          <div className="bg-amber-50 border-2 border-amber-400 rounded-xl p-4 md:p-5">
            <div className="flex gap-3">
              <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-amber-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-amber-900">
                <p className="font-semibold mb-1">Important Disclosure — Please Read Before Applying</p>
                <p className="leading-relaxed">
                  GlobePassHub is a private third-party service operated by OpenGov Services LLC. We are <strong>NOT</strong> affiliated with, endorsed by, or connected to the Government of Canada or any official government agency. You can apply directly through the official Government of Canada website and pay only the CAD $7.00 government fee.{' '}
                  <a
                    href={content.disclaimer.officialSiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 underline font-semibold hover:text-amber-700"
                  >
                    Apply directly at canada.ca <ExternalLink className="w-3 h-3" />
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Canada eTA Application
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Complete your electronic travel authorization application in just a few minutes.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="max-w-3xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={clsx(
                      'w-10 h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all',
                      currentStep > step.id ? 'bg-green-500 text-white' :
                      currentStep === step.id ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'
                    )}
                  >
                    {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
                  </div>
                  <span className="text-xs mt-2 text-gray-600 hidden sm:block">{step.name}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={clsx('w-12 sm:w-24 h-1 mx-2', currentStep > step.id ? 'bg-green-500' : 'bg-gray-200')} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
              {/* Step 1 */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Personal Information</h2>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                      <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Enter first name" className={clsx(errors.firstName && 'border-red-500')} />
                      {errors.firstName && <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                      <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Enter last name" className={clsx(errors.lastName && 'border-red-500')} />
                      {errors.lastName && <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email@example.com" className={clsx(errors.email && 'border-red-500')} />
                    {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number (Optional)</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="+1 (555) 000-0000" />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                      <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange} className={clsx(errors.dateOfBirth && 'border-red-500')} />
                      {errors.dateOfBirth && <p className="mt-1 text-sm text-red-500">{errors.dateOfBirth}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nationality *</label>
                      <select name="nationality" value={formData.nationality} onChange={handleChange} className={clsx(errors.nationality && 'border-red-500')}>
                        <option value="">Select nationality</option>
                        {nationalities.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                      {errors.nationality && <p className="mt-1 text-sm text-red-500">{errors.nationality}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Passport Information</h2>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Passport Number *</label>
                    <input type="text" name="passportNumber" value={formData.passportNumber} onChange={handleChange} placeholder="Enter passport number" className={clsx(errors.passportNumber && 'border-red-500')} />
                    {errors.passportNumber && <p className="mt-1 text-sm text-red-500">{errors.passportNumber}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Passport Expiry Date *</label>
                      <input type="date" name="passportExpiry" value={formData.passportExpiry} onChange={handleChange} className={clsx(errors.passportExpiry && 'border-red-500')} />
                      {errors.passportExpiry && <p className="mt-1 text-sm text-red-500">{errors.passportExpiry}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Issuing Country *</label>
                      <select name="passportCountry" value={formData.passportCountry} onChange={handleChange} className={clsx(errors.passportCountry && 'border-red-500')}>
                        <option value="">Select country</option>
                        {nationalities.map(n => <option key={n} value={n}>{n}</option>)}
                      </select>
                      {errors.passportCountry && <p className="mt-1 text-sm text-red-500">{errors.passportCountry}</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Travel Information</h2>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Purpose of Travel *</label>
                    <select name="purposeOfTravel" value={formData.purposeOfTravel} onChange={handleChange} className={clsx(errors.purposeOfTravel && 'border-red-500')}>
                      <option value="">Select purpose</option>
                      <option value="tourism">Tourism</option>
                      <option value="business">Business</option>
                      <option value="transit">Transit</option>
                      <option value="visiting">Visiting Family/Friends</option>
                    </select>
                    {errors.purposeOfTravel && <p className="mt-1 text-sm text-red-500">{errors.purposeOfTravel}</p>}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expected Arrival Date *</label>
                      <input type="date" name="arrivalDate" value={formData.arrivalDate} onChange={handleChange} className={clsx(errors.arrivalDate && 'border-red-500')} />
                      {errors.arrivalDate && <p className="mt-1 text-sm text-red-500">{errors.arrivalDate}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Expected Departure Date</label>
                      <input type="date" name="departureDate" value={formData.departureDate} onChange={handleChange} />
                    </div>
                  </div>
                  <div className="pt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-4">Select Processing Speed</label>

                    {/* Fee breakdown disclosure */}
                    <div className="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-4">
                      <div className="flex gap-3">
                        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                        <div className="text-sm text-blue-900 leading-relaxed">
                          <p className="font-semibold mb-1">Pricing Transparency</p>
                          <p>
                            Our service fees include the official Government of Canada eTA fee of <strong>CAD $7.00</strong> (approximately USD $5.00) plus our professional review and submission service fee. If you apply directly through the official Government of Canada website at{' '}
                            <a
                              href={content.disclaimer.officialSiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline font-semibold"
                            >
                              canada.ca
                            </a>
                            , you will only pay the CAD $7.00 government fee.
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {processingOptions.map(option => (
                        <label key={option.id} className={clsx('flex items-center justify-between p-4 rounded-xl border-2 cursor-pointer transition-all', formData.processingSpeed === option.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300')}>
                          <div className="flex items-center gap-4">
                            <input type="radio" name="processingSpeed" value={option.id} checked={formData.processingSpeed === option.id} onChange={handleChange} className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="font-semibold text-gray-900">{option.name}</p>
                              <p className="text-sm text-gray-500">{option.time}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-blue-600">{option.price}</p>
                            <p className="text-xs text-gray-500">includes CAD $7.00 govt. fee</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4 */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Review Your Application</h2>
                  <div className="space-y-6">
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h3 className="font-semibold text-gray-900 mb-3">Personal Information</h3>
                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Name:</span> {formData.firstName} {formData.lastName}</p>
                        <p><span className="text-gray-500">Email:</span> {formData.email}</p>
                        <p><span className="text-gray-500">Date of Birth:</span> {formData.dateOfBirth}</p>
                        <p><span className="text-gray-500">Nationality:</span> {formData.nationality}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h3 className="font-semibold text-gray-900 mb-3">Passport Details</h3>
                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Passport Number:</span> {formData.passportNumber}</p>
                        <p><span className="text-gray-500">Expiry:</span> {formData.passportExpiry}</p>
                        <p><span className="text-gray-500">Issuing Country:</span> {formData.passportCountry}</p>
                      </div>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-xl">
                      <h3 className="font-semibold text-gray-900 mb-3">Travel Details</h3>
                      <div className="grid sm:grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Purpose:</span> {formData.purposeOfTravel}</p>
                        <p><span className="text-gray-500">Arrival:</span> {formData.arrivalDate}</p>
                        {formData.departureDate && <p><span className="text-gray-500">Departure:</span> {formData.departureDate}</p>}
                      </div>
                    </div>
                    <div className="p-4 bg-blue-50 rounded-xl border border-blue-200">
                      <h3 className="font-semibold text-gray-900 mb-2">Selected Service</h3>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{selectedProcessing?.name}</p>
                          <p className="text-sm text-gray-500">{selectedProcessing?.time}</p>
                        </div>
                        <p className="text-2xl font-bold text-blue-600">{selectedProcessing?.price}</p>
                      </div>
                      <p className="text-xs text-gray-600 mt-3 pt-3 border-t border-blue-200">
                        Total includes the official Government of Canada eTA fee of CAD $7.00 plus our professional service fee. The CAD $7.00 portion is paid to the Government of Canada on your behalf as part of submitting your application.
                      </p>
                    </div>

                    {/* Required acknowledgement */}
                    <div className="p-4 bg-amber-50 rounded-xl border-2 border-amber-300">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={acknowledgement}
                          onChange={(e) => {
                            setAcknowledgement(e.target.checked)
                            if (e.target.checked) setAcknowledgementError('')
                          }}
                          className="w-5 h-5 mt-0.5 text-amber-600 flex-shrink-0"
                        />
                        <span className="text-sm text-gray-800 leading-relaxed">
                          <strong>I acknowledge and understand</strong> that GlobePassHub (operated by OpenGov Services LLC) is a private, third-party service and is <strong>NOT affiliated with the Government of Canada</strong> or any government agency. I understand that I could apply directly through the official Government of Canada website at{' '}
                          <a
                            href={content.disclaimer.officialSiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="underline font-semibold text-blue-700"
                          >
                            canada.ca
                          </a>{' '}
                          for the standard government fee of CAD $7.00 only, without using this service. I am voluntarily choosing to use GlobePassHub&apos;s optional review and submission assistance, and I understand that the price I am paying includes both the government fee and a separate service fee.
                        </span>
                      </label>
                      {acknowledgementError && (
                        <p className="mt-2 ml-8 text-sm text-red-600 font-medium">{acknowledgementError}</p>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-gray-500">By submitting this application, you agree to our <a href="/terms-and-conditions" className="text-blue-600 underline">Terms of Service</a>, <a href="/privacy-policy" className="text-blue-600 underline">Privacy Policy</a>, <a href="/refund-policy" className="text-blue-600 underline">Refund Policy</a>, and <a href="/disclaimer" className="text-blue-600 underline">Disclaimer</a>.</p>
                </div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t">
                {currentStep > 1 ? (
                  <button type="button" onClick={handleBack} className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors">
                    <ChevronLeft className="w-5 h-5" /> Back
                  </button>
                ) : <div />}
                {currentStep < 4 ? (
                  <button type="button" onClick={handleNext} className="btn-primary">
                    Continue <ChevronRight className="w-5 h-5 ml-2" />
                  </button>
                ) : (
                  <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-50">
                    {isSubmitting ? 'Submitting...' : 'Submit Application'}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-semibold text-gray-900 mb-4">Why Choose Us</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Shield className="w-6 h-6 text-green-500 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Secure & Confidential</p>
                    <p className="text-sm text-gray-500">Your data is encrypted and protected</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Fast Processing</p>
                    <p className="text-sm text-gray-500">Get your eTA quickly and efficiently</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Headphones className="w-6 h-6 text-purple-500 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-gray-900">Expert Support</p>
                    <p className="text-sm text-gray-500">Our team is here to help you</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Government disclosure sidebar */}
            <div className="bg-amber-50 border-2 border-amber-300 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                <h3 className="font-semibold text-gray-900">Not a Government Site</h3>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                GlobePassHub is a private commercial service. We are <strong>not</strong> affiliated with the Government of Canada.
              </p>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                You may apply directly with the Government of Canada and pay only the CAD $7.00 government fee.
              </p>
              <a
                href={content.disclaimer.officialSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 underline hover:text-blue-800"
              >
                Visit canada.ca <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="font-semibold text-gray-900 mb-2">Need Help?</h3>
              <p className="text-sm text-gray-600 mb-3">Our support team is available to assist you.</p>
              <a href="mailto:info@globepasshub.com" className="text-blue-600 font-medium hover:underline">info@globepasshub.com</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
