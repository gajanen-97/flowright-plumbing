import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { services, businessInfo } from '../data/mockData'

export default function Services() {
  const location = useLocation()

  useEffect(() => {
    document.title = 'Our Services — FlowRight Plumbing'
  }, [])

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1))
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)
      }
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location.hash])

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Our Services</h1>
          <p className="text-gray-300 text-lg mb-8">
            Licensed plumbers covering all residential and light commercial plumbing needs across Western Sydney.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={businessInfo.phoneHref} className="btn-cta text-lg">
              📞 Call {businessInfo.phone}
            </a>
            <Link to="/contact" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* Service sections */}
      <div className="max-w-5xl mx-auto px-4 py-12 space-y-20">
        {services.map((service, index) => (
          <section
            key={service.id}
            id={service.id}
            className={`scroll-mt-20 ${index > 0 ? 'pt-6 border-t border-gray-100' : ''}`}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{service.icon}</div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-primary">{service.title}</h2>
                {service.tagline && (
                  <span className="inline-block bg-cta text-white text-xs font-bold px-3 py-0.5 rounded-full mt-1">
                    {service.tagline}
                  </span>
                )}
              </div>
            </div>

            <p className="text-gray-700 text-base leading-relaxed mb-6">{service.longDescription}</p>

            {/* Safety notice for gas fitting */}
            {service.safetyNotice && (
              <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-r-lg mb-6">
                <p className="text-red-800 text-sm font-semibold">⚠️ Safety Notice</p>
                <p className="text-red-700 text-sm mt-1">{service.safetyNotice}</p>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* What's included */}
              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-primary mb-4">What's Included</h3>
                <ul className="space-y-2">
                  {service.includedItems.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-green-500 font-bold mt-0.5">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Pricing + CTA */}
              <div className="flex flex-col gap-4">
                <div className="bg-primary text-white rounded-xl p-6">
                  <h3 className="font-bold text-cta mb-2">Pricing</h3>
                  {service.priceFrom ? (
                    <>
                      <div className="text-3xl font-extrabold text-white">From ${service.priceFrom}</div>
                      <p className="text-gray-300 text-xs mt-1">Includes first 30 min on-site. Parts & materials additional. GST included.</p>
                    </>
                  ) : (
                    <>
                      <div className="text-lg font-bold text-white">Call for emergency pricing</div>
                      <p className="text-gray-300 text-xs mt-1">Transparent callout fees — no surprises. Ask when you call.</p>
                    </>
                  )}
                  <a
                    href={businessInfo.phoneHref}
                    className="mt-4 block text-center bg-cta hover:bg-cta-dark text-white font-bold py-2.5 rounded-lg transition-colors text-sm"
                  >
                    📞 Call {businessInfo.phone}
                  </a>
                </div>
                <Link
                  to="/contact"
                  className="block text-center border-2 border-primary text-primary font-semibold py-3 rounded-xl hover:bg-primary hover:text-white transition-colors text-sm"
                >
                  Request a Quote for This Service
                </Link>
              </div>
            </div>

            {/* Service-specific extras */}
            {service.methods && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.methods.map((m) => (
                  <div key={m.title} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
                    <div className="text-2xl mb-2">{m.icon}</div>
                    <h4 className="font-bold text-primary text-sm mb-1">{m.title}</h4>
                    <p className="text-gray-600 text-xs">{m.description}</p>
                  </div>
                ))}
              </div>
            )}

            {service.systemTypes && (
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {service.systemTypes.map((s) => (
                  <div key={s.type} className="text-center bg-blue-50 border border-blue-200 rounded-lg p-3">
                    <div className="font-semibold text-primary text-sm">{s.type}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{s.note}</div>
                  </div>
                ))}
              </div>
            )}

            {service.maintenanceTypes && (
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {service.maintenanceTypes.map((m) => (
                  <div key={m.title} className="flex gap-3 bg-gray-50 rounded-lg p-4">
                    <span className="text-xl flex-shrink-0">{m.icon}</span>
                    <div>
                      <h4 className="font-semibold text-primary text-sm">{m.title}</h4>
                      <p className="text-gray-600 text-xs mt-0.5">{m.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="bg-primary text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Get Started?</h2>
          <p className="text-gray-300 mb-8">Call us now for an immediate response, or request a free quote and we'll be in touch shortly.</p>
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
