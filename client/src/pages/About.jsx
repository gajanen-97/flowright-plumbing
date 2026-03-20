import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import TestimonialCard from '../components/UI/TestimonialCard'
import { businessInfo, team, testimonials } from '../data/mockData'

const credentials = [
  { icon: '📋', title: 'NSW Plumbing Licence', value: businessInfo.licence },
  { icon: '🔥', title: 'Gas Fitting Authorisation', value: 'Lic. No. GA-48712' },
  { icon: '🛡️', title: 'Public Liability Insurance', value: '$20M coverage' },
  { icon: '⚖️', title: 'NSW Fair Trading', value: 'Registered contractor' },
  { icon: '🔧', title: 'Master Plumbers Assoc.', value: 'Member since 2012' },
  { icon: '🌱', title: 'TAFE NSW Partner', value: 'Apprenticeship host' },
]

const community = [
  {
    icon: '🏉',
    title: 'Blacktown Tigers FC',
    desc: `FlowRight has proudly sponsored the Blacktown Tigers junior rugby league club since 2018. We believe in investing in local communities and the next generation.`,
  },
  {
    icon: '👴',
    title: 'Free Safety Checks for Pensioners',
    desc: 'Every year, our team volunteers free plumbing safety inspections for eligible pensioners across Western Sydney — because everyone deserves safe plumbing.',
  },
  {
    icon: '🎓',
    title: 'Apprenticeship Programme',
    desc: 'We partner with TAFE NSW to host plumbing apprentices, giving local young people a pathway into a skilled trade with hands-on mentorship from our team.',
  },
]

export default function About() {
  useEffect(() => {
    document.title = 'About Us — FlowRight Plumbing'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="bg-hero-gradient text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">About FlowRight Plumbing</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            {businessInfo.yearsExperience} years of trusted, professional plumbing across Western Sydney. Built on reliability, honesty, and showing up when it matters most.
          </p>
        </div>
      </section>

      {/* Our story */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="section-heading">Our Story</h2>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                FlowRight Plumbing was founded in {businessInfo.founded} by Dave Mitchell, a Parramatta local who had spent a decade working for large plumbing companies across Sydney. Frustrated by slow response times and hidden fees, Dave set out to build something different.
              </p>
              <p>
                The mission from day one: answer every call, arrive fast, and charge a fair price. That philosophy hasn't changed. Today, FlowRight is one of Western Sydney's most trusted plumbing teams — with a {businessInfo.googleRating}-star Google rating and over {businessInfo.reviewCount} five-star reviews.
              </p>
              <p>
                From emergency burst pipes to full bathroom renovations, we handle it all. Licensed, insured, and proud to serve our community.
              </p>
            </div>
          </div>
          <div className="bg-primary text-white rounded-2xl p-8 shadow-xl">
            <h3 className="text-cta font-bold text-xl mb-6">Why Customers Choose Us</h3>
            <ul className="space-y-4">
              {[
                { icon: '✅', text: `${businessInfo.yearsExperience}+ years local experience` },
                { icon: '✅', text: '60-minute emergency response guarantee' },
                { icon: '✅', text: 'Upfront, fixed pricing — no surprises' },
                { icon: '✅', text: '24/7 availability including public holidays' },
                { icon: '✅', text: 'NSW licensed & fully insured' },
                { icon: '✅', text: `${businessInfo.googleRating}/5 Google rating from ${businessInfo.reviewCount}+ reviews` },
              ].map(({ icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm">
                  <span className="text-green-400 font-bold mt-0.5">{icon}</span>
                  <span>{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="section-heading">Meet the Team</h2>
            <p className="text-gray-600">The licensed professionals who show up for you — day or night.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member) => (
              <div
                key={member.id}
                className={`bg-white rounded-2xl shadow-md border-t-4 p-7 ${member.isFeatured ? 'border-cta' : 'border-primary'}`}
              >
                <div className="text-5xl mb-4 text-center">{member.icon}</div>
                <h3 className="font-extrabold text-primary text-xl text-center mb-1">{member.name}</h3>
                <p className="text-cta text-sm font-semibold text-center mb-1">{member.role}</p>
                <p className="text-gray-400 text-xs text-center mb-4">{member.licenceNote} · {member.yearsExperience} years exp.</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Licences & credentials */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">Licences, Insurance & Accreditations</h2>
            <p className="text-gray-600">All the credentials you'd expect from a professional plumbing business — and then some.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {credentials.map(({ icon, title, value }) => (
              <div key={title} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm flex items-start gap-4">
                <span className="text-3xl flex-shrink-0">{icon}</span>
                <div>
                  <h3 className="font-semibold text-primary text-sm">{title}</h3>
                  <p className="text-gray-600 text-xs mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">Community Involvement</h2>
            <p className="text-gray-600">We're not just a business — we're part of the Western Sydney community.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {community.map(({ icon, title, desc }) => (
              <div key={title} className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                <div className="text-4xl mb-3">{icon}</div>
                <h3 className="font-bold text-primary mb-2">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.slice(3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 px-4 bg-primary text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to Work with a Team You Can Trust?</h2>
          <p className="text-gray-300 mb-8">Call us now or request a free quote — we'll get back to you fast.</p>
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
