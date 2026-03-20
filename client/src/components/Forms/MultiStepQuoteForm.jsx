import { useState, useRef } from 'react'
import { Link } from 'react-router-dom'
import { businessInfo, services } from '../../data/mockData'

const STEPS = [
  { number: 1, label: 'Service Type' },
  { number: 2, label: 'Job Details' },
  { number: 3, label: 'Photos' },
  { number: 4, label: 'Your Details' },
  { number: 5, label: 'Review & Submit' },
]

const SERVICE_OPTIONS = [
  ...services.map((s) => ({ value: s.id, label: s.title })),
  { value: 'other', label: 'Other / Not Sure' },
]

const URGENCY_OPTIONS = [
  {
    value: 'emergency',
    label: 'Emergency — I need help now',
    desc: "We'll call you within 15 minutes",
    color: 'border-red-500 bg-red-50',
    selectedColor: 'border-red-600 bg-red-100 ring-2 ring-red-500',
  },
  {
    value: 'urgent',
    label: 'Urgent — within 48 hours',
    desc: "We'll be in touch within 2–4 hours",
    color: 'border-cta bg-orange-50',
    selectedColor: 'border-cta bg-orange-100 ring-2 ring-cta',
  },
  {
    value: 'routine',
    label: 'Routine — no rush',
    desc: "We'll get back to you within 1–2 business days",
    color: 'border-gray-300 bg-gray-50',
    selectedColor: 'border-primary bg-blue-50 ring-2 ring-primary',
  },
]

const getTimeframe = (urgency) => {
  const map = {
    emergency: "We'll call you back within 15 minutes. For the fastest response, call us now.",
    urgent: "We'll be in touch within 2–4 hours to confirm a booking.",
    routine: "We'll get back to you within 1–2 business days with a quote.",
  }
  return map[urgency] || "We'll be in touch shortly."
}

const serviceLabel = (value) =>
  SERVICE_OPTIONS.find((s) => s.value === value)?.label || value

const urgencyLabel = (value) =>
  URGENCY_OPTIONS.find((u) => u.value === value)?.label || value

export default function MultiStepQuoteForm() {
  const [formData, setFormData] = useState({
    service: '',
    urgency: '',
    description: '',
    photos: [],
    photoPreviews: [],
    name: '',
    email: '',
    phone: '',
    suburb: '',
    postcode: '',
  })
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitResult, setSubmitResult] = useState(null) // null | 'success' | 'error'
  const [submitError, setSubmitError] = useState('')
  const [errors, setErrors] = useState({})
  const fileInputRef = useRef(null)

  const updateField = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }))
  }

  const handlePhotoChange = (e) => {
    const files = Array.from(e.target.files).slice(0, 5)
    const previews = []
    let loaded = 0
    if (files.length === 0) {
      setFormData((prev) => ({ ...prev, photos: [], photoPreviews: [] }))
      return
    }
    files.forEach((file) => {
      const reader = new FileReader()
      reader.onload = (ev) => {
        previews.push(ev.target.result)
        loaded++
        if (loaded === files.length) {
          setFormData((prev) => ({ ...prev, photos: files, photoPreviews: [...previews] }))
        }
      }
      reader.readAsDataURL(file)
    })
  }

  const validateStep = (step) => {
    const newErrors = {}
    if (step === 1 && !formData.service) {
      newErrors.service = 'Please select a service type.'
    }
    if (step === 2) {
      if (!formData.urgency) newErrors.urgency = 'Please select an urgency level.'
      if (!formData.description.trim()) newErrors.description = 'Please describe the problem.'
    }
    if (step === 4) {
      if (!formData.name.trim()) newErrors.name = 'Full name is required.'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required.'
      if (!formData.suburb.trim()) newErrors.suburb = 'Suburb is required.'
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address.'
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleBack = () => {
    setCurrentStep((prev) => prev - 1)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const payload = {
        service: formData.service,
        urgency: formData.urgency,
        description: formData.description,
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        suburb: formData.suburb,
        postcode: formData.postcode,
        photoCount: formData.photos.length,
      }
      const res = await fetch('/api/send-quote', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Server error')
      setSubmitResult('success')
    } catch (err) {
      setSubmitError(err.message)
      setSubmitResult('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  // Success screen
  if (submitResult === 'success') {
    return (
      <div className="bg-white rounded-2xl shadow-lg p-8 text-center">
        <div className="text-6xl mb-4">✅</div>
        <h2 className="text-2xl font-bold text-primary mb-3">Quote Request Received!</h2>
        <p className="text-gray-600 mb-2">{getTimeframe(formData.urgency)}</p>
        {formData.urgency === 'emergency' && (
          <div className="mt-4 bg-red-50 border-2 border-red-500 rounded-xl p-4">
            <p className="text-red-700 font-bold mb-2">For immediate assistance:</p>
            <a href={businessInfo.phoneHref} className="text-2xl font-extrabold text-red-600 hover:text-red-700">
              📞 {businessInfo.phone}
            </a>
          </div>
        )}
        <p className="mt-6 text-sm text-gray-500">
          A confirmation has been sent to{' '}
          <span className="font-medium">{formData.email || 'your email'}</span>
        </p>
        <Link
          to="/"
          className="inline-block mt-6 bg-primary text-white font-semibold px-6 py-3 rounded-lg hover:bg-primary-dark transition-colors"
        >
          Back to Home
        </Link>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
      {/* Progress bar */}
      <div className="bg-gray-100 px-6 pt-6">
        <div className="flex items-center justify-between mb-2">
          {STEPS.map((step) => (
            <div key={step.number} className="flex flex-col items-center flex-1">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step.number < currentStep
                    ? 'bg-green-500 text-white'
                    : step.number === currentStep
                    ? 'bg-cta text-white'
                    : 'bg-gray-300 text-gray-500'
                }`}
              >
                {step.number < currentStep ? '✓' : step.number}
              </div>
              <span className="text-xs mt-1 text-gray-500 hidden sm:block text-center">{step.label}</span>
            </div>
          ))}
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
          <div
            className="bg-cta h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />
        </div>
        <p className="text-sm text-gray-500 mb-4 text-right">
          Step {currentStep} of {STEPS.length}
        </p>
      </div>

      <div className="p-6 sm:p-8">
        {/* Step 1 — Service Type */}
        {currentStep === 1 && (
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">What service do you need?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SERVICE_OPTIONS.map(({ value, label }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => updateField('service', value)}
                  className={`text-left px-4 py-3 rounded-lg border-2 transition-all font-medium text-sm ${
                    formData.service === value
                      ? 'border-cta bg-orange-50 text-cta'
                      : 'border-gray-200 hover:border-primary text-gray-700'
                  }`}
                >
                  {value === 'emergency-plumbing' ? '🚨 ' : value === 'other' ? '❓ ' : ''}
                  {label}
                </button>
              ))}
            </div>
            {errors.service && <p className="text-red-500 text-sm mt-3">{errors.service}</p>}
          </div>
        )}

        {/* Step 2 — Urgency + Description */}
        {currentStep === 2 && (
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">How urgent is this?</h2>
            <div className="space-y-3 mb-6">
              {URGENCY_OPTIONS.map(({ value, label, desc, color, selectedColor }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => updateField('urgency', value)}
                  className={`w-full text-left px-4 py-4 rounded-lg border-2 transition-all ${
                    formData.urgency === value ? selectedColor : color
                  }`}
                >
                  <div className="font-semibold text-gray-800">{label}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{desc}</div>
                </button>
              ))}
            </div>
            {errors.urgency && <p className="text-red-500 text-sm mb-4">{errors.urgency}</p>}

            {formData.urgency === 'emergency' && (
              <div className="bg-red-50 border border-red-300 rounded-lg p-4 mb-4">
                <p className="text-red-700 text-sm font-semibold">
                  For the fastest emergency response, call us directly:
                </p>
                <a href={businessInfo.phoneHref} className="text-red-600 font-extrabold text-lg hover:text-red-700">
                  📞 {businessInfo.phone}
                </a>
              </div>
            )}

            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Describe the problem <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => updateField('description', e.target.value)}
              placeholder="e.g. Kitchen sink completely blocked, water backing up into bathroom drain..."
              rows={5}
              className={`w-full border-2 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary resize-none transition-colors ${
                errors.description ? 'border-red-400' : 'border-gray-200'
              }`}
            />
            {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
          </div>
        )}

        {/* Step 3 — Photos */}
        {currentStep === 3 && (
          <div>
            <h2 className="text-xl font-bold text-primary mb-2">Add photos <span className="text-gray-400 font-normal text-base">(optional)</span></h2>
            <p className="text-gray-500 text-sm mb-6">Photos help us assess the job and give you a more accurate quote. Up to 5 images.</p>

            <label className="block w-full border-2 border-dashed border-gray-300 rounded-xl p-8 text-center cursor-pointer hover:border-primary transition-colors">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoChange}
                className="hidden"
              />
              <div className="text-4xl mb-2">📷</div>
              <p className="text-sm font-semibold text-gray-600">Click to upload photos</p>
              <p className="text-xs text-gray-400 mt-1">JPEG, PNG, HEIC — up to 5 files</p>
            </label>

            {formData.photoPreviews.length > 0 && (
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {formData.photoPreviews.map((src, i) => (
                  <div key={i} className="relative rounded-lg overflow-hidden aspect-square bg-gray-100">
                    <img src={src} alt={`Upload ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            )}

            {formData.photoPreviews.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setFormData((prev) => ({ ...prev, photos: [], photoPreviews: [] }))
                  if (fileInputRef.current) fileInputRef.current.value = ''
                }}
                className="mt-3 text-sm text-red-500 hover:text-red-700 underline"
              >
                Remove all photos
              </button>
            )}
          </div>
        )}

        {/* Step 4 — Contact Details */}
        {currentStep === 4 && (
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">Your contact details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="John Smith"
                  className={`w-full border-2 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors ${
                    errors.name ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="04XX XXX XXX"
                  className={`w-full border-2 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors ${
                    errors.phone ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="you@example.com"
                  className={`w-full border-2 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors ${
                    errors.email ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Suburb <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.suburb}
                  onChange={(e) => updateField('suburb', e.target.value)}
                  placeholder="Parramatta"
                  className={`w-full border-2 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors ${
                    errors.suburb ? 'border-red-400' : 'border-gray-200'
                  }`}
                />
                {errors.suburb && <p className="text-red-500 text-xs mt-1">{errors.suburb}</p>}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Postcode</label>
                <input
                  type="text"
                  value={formData.postcode}
                  onChange={(e) => updateField('postcode', e.target.value)}
                  placeholder="2150"
                  maxLength={4}
                  className="w-full border-2 border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 5 — Review & Submit */}
        {currentStep === 5 && (
          <div>
            <h2 className="text-xl font-bold text-primary mb-6">Review your request</h2>
            <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-500">Service</span>
                <span className="font-medium">{serviceLabel(formData.service)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-gray-500">Urgency</span>
                <span className={`font-medium ${formData.urgency === 'emergency' ? 'text-red-600' : ''}`}>
                  {urgencyLabel(formData.urgency)}
                </span>
              </div>
              <div className="border-t border-gray-200 pt-3">
                <span className="font-semibold text-gray-500 block mb-1">Description</span>
                <span className="text-gray-700">{formData.description}</span>
              </div>
              {formData.photos.length > 0 && (
                <div className="flex justify-between border-t border-gray-200 pt-3">
                  <span className="font-semibold text-gray-500">Photos</span>
                  <span>{formData.photos.length} attached</span>
                </div>
              )}
              <div className="border-t border-gray-200 pt-3 space-y-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-500">Name</span>
                  <span>{formData.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-500">Phone</span>
                  <span>{formData.phone}</span>
                </div>
                {formData.email && (
                  <div className="flex justify-between">
                    <span className="font-semibold text-gray-500">Email</span>
                    <span>{formData.email}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="font-semibold text-gray-500">Location</span>
                  <span>{formData.suburb}{formData.postcode ? ` ${formData.postcode}` : ''}</span>
                </div>
              </div>
            </div>

            {submitResult === 'error' && (
              <div className="bg-red-50 border border-red-300 rounded-lg p-4 mb-4 text-sm text-red-700">
                <p className="font-bold mb-1">Error: {submitError}</p>
                Something went wrong. Please try again or call us directly on{' '}
                <a href={businessInfo.phoneHref} className="font-bold underline">
                  {businessInfo.phone}
                </a>.
              </div>
            )}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
          {currentStep > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:border-primary hover:text-primary transition-colors"
            >
              ← Back
            </button>
          ) : (
            <div />
          )}

          {currentStep < STEPS.length ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-8 py-3 bg-cta text-white font-semibold rounded-lg hover:bg-cta-dark transition-colors"
            >
              Next →
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-8 py-3 bg-primary text-white font-bold rounded-lg hover:bg-primary-dark transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Sending...' : 'Submit Request ✓'}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
