import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import MultiStepQuoteForm from '../components/Forms/MultiStepQuoteForm'
import { businessInfo } from '../data/mockData'

export default function Contact() {
  useEffect(() => {
    document.title = 'Get a Free Quote — FlowRight Plumbing'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Get a Free Quote</h1>
          <p className="text-gray-300 text-lg mb-4 max-w-2xl mx-auto">
            Fill in the form below and we'll get back to you with a no-obligation quote. For emergencies, please call us directly.
          </p>
          {/* Emergency callout */}
          <div className="inline-flex items-center gap-3 bg-red-600/80 border border-red-400 text-white rounded-xl px-5 py-3 text-sm font-semibold">
            🚨 Plumbing emergency?{' '}
            <a href={businessInfo.phoneHref} className="underline font-extrabold hover:text-red-200">
              Call {businessInfo.phone} now
            </a>
          </div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Form */}
          <div className="lg:col-span-2">
            <MultiStepQuoteForm />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Call card */}
            <div className="bg-primary text-white rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">📞</div>
              <h3 className="font-bold text-xl mb-1">Call Us Directly</h3>
              <p className="text-gray-300 text-sm mb-4">Fastest way to get help — we always answer.</p>
              <a
                href={businessInfo.phoneHref}
                className="block text-center bg-cta hover:bg-cta-dark text-white font-extrabold text-xl py-4 rounded-xl transition-colors"
              >
                {businessInfo.phone}
              </a>
              <p className="text-gray-400 text-xs mt-2">Available 24/7 including public holidays</p>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
              <h3 className="font-bold text-primary mb-4">Hours of Operation</h3>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-gray-100">
                  {[
                    ['Mon – Fri', '7:00am – 6:00pm'],
                    ['Saturday', '7:00am – 4:00pm'],
                    ['Sunday', 'Emergency only'],
                    ['Public Holidays', 'Emergency only'],
                  ].map(([day, hours]) => (
                    <tr key={day}>
                      <td className="py-2 font-medium text-gray-600">{day}</td>
                      <td className="py-2 text-right text-gray-800">{hours}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="text-xs text-gray-400 mt-3">
                Emergency plumbing available 24/7 — additional callout fees apply after hours.
              </p>
            </div>

            {/* Contact info */}
            <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
              <h3 className="font-bold text-primary mb-4">Contact Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="text-cta text-lg">📞</span>
                  <div>
                    <p className="text-gray-500 text-xs">Phone</p>
                    <a href={businessInfo.phoneHref} className="font-bold text-primary hover:text-cta transition-colors">
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cta text-lg">✉️</span>
                  <div>
                    <p className="text-gray-500 text-xs">Email</p>
                    <a href={`mailto:${businessInfo.email}`} className="text-gray-700 hover:text-primary transition-colors break-all">
                      {businessInfo.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-cta text-lg">📍</span>
                  <div>
                    <p className="text-gray-500 text-xs">Service Area</p>
                    <p className="text-gray-700">Western Sydney</p>
                    <Link to="/service-area" className="text-cta text-xs hover:underline">Check your postcode →</Link>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-100 text-xs text-gray-400 space-y-0.5">
                <p>Licence: {businessInfo.licence}</p>
                <p>ABN: {businessInfo.abn}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
