import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import TrustBar from '../components/UI/TrustBar'
import ServiceCard from '../components/UI/ServiceCard'
import TestimonialCard from '../components/UI/TestimonialCard'
import { businessInfo, services, testimonials, serviceAreas } from '../data/mockData'

const whyChooseUs = [
  { icon: '⚡', title: '60-Minute Response', desc: 'We guarantee arrival within 60 minutes for all emergency callouts across Western Sydney.' },
  { icon: '📞', title: 'Always Available', desc: '24/7/365 — we answer every call, day or night, weekends and public holidays.' },
  { icon: '💰', title: 'Fixed, Upfront Pricing', desc: 'No surprise bills. You get a clear price before we start any work.' },
  { icon: '🏆', title: 'Licensed & Insured', desc: 'NSW Plumbing Licence #267891, gas fitting authorisation, and $20M public liability insurance.' },
]

export default function Home() {
  useEffect(() => {
    document.title = "FlowRight Plumbing — Western Sydney's Emergency Plumber"
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient text-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-cta/20 border border-cta/40 text-cta font-bold px-4 py-2 rounded-full text-sm mb-6">
            ⚡ 60-Minute Response Guarantee
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Western Sydney's<br />
            <span className="text-cta">Emergency Plumber</span>
          </h1>
          <p className="text-gray-300 text-lg sm:text-xl mb-8 max-w-2xl mx-auto">
            Burst pipes, blocked drains, gas leaks — we answer 24/7 and guarantee arrival within 60 minutes. {businessInfo.yearsExperience} years serving Parramatta, Penrith, Blacktown and beyond.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center justify-center gap-2 bg-cta hover:bg-cta-dark text-white font-extrabold text-lg px-8 py-4 rounded-xl transition-colors shadow-lg"
            >
              📞 Call {businessInfo.phone}
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-lg px-8 py-4 rounded-xl border border-white/30 transition-colors"
            >
              Get a Free Quote →
            </Link>
          </div>
          <div className="mt-8 flex items-center justify-center gap-1 text-sm text-gray-400">
            <span className="text-cta">{'★'.repeat(5)}</span>
            <span className="ml-2 font-semibold text-white">{businessInfo.googleRating}</span>
            <span>/ 5 from {businessInfo.reviewCount}+ reviews</span>
          </div>
        </div>
      </section>

      {/* Pipe divider */}
      <div className="pipe-divider" />

      {/* Trust bar */}
      <TrustBar />

      {/* Services */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From burst pipe emergencies to full bathroom renovations — our licensed team handles it all.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Emergency CTA */}
      <section className="bg-cta text-white py-14 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">Plumbing Emergency Right Now?</h2>
          <p className="text-orange-100 text-lg mb-8">
            Don't wait — call us immediately. We answer every call 24/7 and guarantee arrival within 60 minutes.
          </p>
          <a
            href={businessInfo.phoneHref}
            className="inline-flex items-center gap-3 bg-white text-cta hover:bg-orange-50 font-extrabold text-2xl px-10 py-5 rounded-2xl transition-colors shadow-xl animate-pulse-ring"
          >
            📞 {businessInfo.phone}
          </a>
          <p className="mt-4 text-orange-100 text-sm">Average response time: {businessInfo.avgResponseMinutes} minutes</p>
        </div>
      </section>

      {/* Why Choose FlowRight */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="section-heading">Why Western Sydney Trusts FlowRight</h2>
              <p className="text-gray-600 mb-8">
                Since {businessInfo.founded}, we've built our reputation on showing up fast, doing the job right, and treating every customer's home with respect.
              </p>
              <div className="space-y-5">
                {whyChooseUs.map(({ icon, title, desc }) => (
                  <div key={title} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-2xl">
                      {icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-primary">{title}</h3>
                      <p className="text-gray-600 text-sm mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-primary text-white rounded-2xl p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-6 text-cta">By the Numbers</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-cta">{businessInfo.yearsExperience}+</div>
                  <div className="text-gray-300 text-sm mt-1">Years in Business</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-cta">{businessInfo.reviewCount}+</div>
                  <div className="text-gray-300 text-sm mt-1">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-cta">{businessInfo.avgResponseMinutes}</div>
                  <div className="text-gray-300 text-sm mt-1">Avg. Response (min)</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-cta">{businessInfo.googleRating}★</div>
                  <div className="text-gray-300 text-sm mt-1">Google Rating</div>
                </div>
              </div>
              <div className="mt-6 pt-6 border-t border-primary-light">
                <Link
                  to="/contact"
                  className="block text-center bg-cta hover:bg-cta-dark text-white font-bold py-3 rounded-xl transition-colors"
                >
                  Get a Free Quote
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">What Our Customers Say</h2>
            <p className="text-gray-600">
              <span className="text-cta font-bold">{'★'.repeat(5)}</span>{' '}
              {businessInfo.googleRating}/5 from over {businessInfo.reviewCount} Google reviews
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Service Areas */}
      <section className="py-16 px-4 bg-primary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold mb-3">We Service All of Western Sydney</h2>
            <p className="text-gray-300">
              Based in Parramatta, covering a broad area within 60 minutes.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {serviceAreas.map(({ suburb, postcode }) => (
              <span
                key={postcode}
                className="bg-primary-light text-white px-3 py-1.5 rounded-full text-sm font-medium"
              >
                {suburb}
              </span>
            ))}
          </div>
          <div className="text-center">
            <p className="text-gray-400 text-sm mb-4">Not sure if we cover your area?</p>
            <Link
              to="/service-area"
              className="inline-block bg-cta hover:bg-cta-dark text-white font-bold px-6 py-3 rounded-lg transition-colors"
            >
              Check Your Postcode →
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
