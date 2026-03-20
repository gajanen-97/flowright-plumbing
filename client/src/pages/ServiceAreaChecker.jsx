import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { coveredPostcodeRanges, serviceAreas, businessInfo } from '../data/mockData'

const checkPostcode = (input) => {
  const trimmed = input.trim()
  const num = parseInt(trimmed, 10)
  if (isNaN(num) || trimmed.length !== 4) return 'invalid'
  return coveredPostcodeRanges.some(([min, max]) => num >= min && num <= max) ? 'covered' : 'not-covered'
}

export default function ServiceAreaChecker() {
  const [postcode, setPostcode] = useState('')
  const [result, setResult] = useState(null) // null | 'covered' | 'not-covered' | 'invalid'

  useEffect(() => {
    document.title = 'Check Your Service Area — FlowRight Plumbing'
  }, [])

  const handleCheck = () => {
    setResult(checkPostcode(postcode))
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleCheck()
  }

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient text-white py-16 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Check Your Area</h1>
          <p className="text-gray-300 text-lg">
            Enter your postcode to find out if FlowRight covers your suburb.
          </p>
        </div>
      </section>

      {/* Checker */}
      <section className="py-16 px-4">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <label className="block text-sm font-bold text-gray-700 mb-3">Enter your postcode</label>
            <div className="flex gap-3">
              <input
                type="text"
                value={postcode}
                onChange={(e) => {
                  setPostcode(e.target.value.replace(/\D/g, '').slice(0, 4))
                  setResult(null)
                }}
                onKeyDown={handleKeyDown}
                placeholder="e.g. 2150"
                maxLength={4}
                className="flex-1 border-2 border-gray-200 rounded-lg px-4 py-3 text-xl font-bold text-center focus:outline-none focus:border-primary transition-colors tracking-widest"
              />
              <button
                onClick={handleCheck}
                disabled={postcode.length !== 4}
                className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Check
              </button>
            </div>

            {/* Results */}
            {result === 'covered' && (
              <div className="mt-6 bg-green-50 border-2 border-green-500 rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">✅</div>
                <h2 className="text-xl font-extrabold text-green-700 mb-2">Great news — we cover your area!</h2>
                <p className="text-green-600 text-sm mb-5">
                  Postcode <strong>{postcode}</strong> is within our service area. We guarantee a 60-minute emergency response.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a href={businessInfo.phoneHref} className="btn-cta text-center">
                    📞 Call {businessInfo.phone}
                  </a>
                  <Link to="/contact" className="btn-primary text-center">
                    Get a Free Quote
                  </Link>
                </div>
              </div>
            )}

            {result === 'not-covered' && (
              <div className="mt-6 bg-orange-50 border-2 border-cta rounded-xl p-6 text-center">
                <div className="text-4xl mb-3">📍</div>
                <h2 className="text-xl font-extrabold text-gray-800 mb-2">
                  Postcode <strong>{postcode}</strong> isn't in our standard area
                </h2>
                <p className="text-gray-600 text-sm mb-5">
                  We may still be able to help, especially for urgent jobs. Give us a call and we'll do our best to get to you.
                </p>
                <a href={businessInfo.phoneHref} className="btn-cta text-center inline-block">
                  📞 Call {businessInfo.phone} to discuss
                </a>
              </div>
            )}

            {result === 'invalid' && (
              <div className="mt-6 bg-red-50 border border-red-300 rounded-xl p-4 text-center">
                <p className="text-red-600 font-semibold text-sm">
                  Please enter a valid 4-digit Australian postcode.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Service areas list */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">Our Service Areas</h2>
            <p className="text-gray-600">We cover these Western Sydney suburbs and all surrounding areas.</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {serviceAreas.map(({ suburb, postcode: pc }) => (
              <div
                key={pc}
                className="bg-white border border-gray-200 rounded-lg px-4 py-3 text-center hover:border-primary hover:shadow-sm transition-all cursor-pointer"
                onClick={() => {
                  setPostcode(String(pc))
                  setResult(checkPostcode(String(pc)))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <div className="font-semibold text-primary text-sm">{suburb}</div>
                <div className="text-gray-400 text-xs">{pc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 bg-primary text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4">In Our Area? We're Ready to Help.</h2>
          <p className="text-gray-300 mb-8">
            Call us now for an immediate response or request a free quote online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={businessInfo.phoneHref} className="btn-cta text-lg text-center">
              📞 {businessInfo.phone}
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center bg-white text-primary font-bold px-6 py-3 rounded-lg hover:bg-gray-100 transition-colors">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
