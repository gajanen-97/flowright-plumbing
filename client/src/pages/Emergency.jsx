import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { businessInfo, emergencyPricing, whatToDoWhileWaiting, serviceAreas } from '../data/mockData'

const emergencyTypes = [
  { icon: '💧', title: 'Burst Pipe', desc: 'Flooding, water damage, loss of pressure', color: 'border-blue-400 bg-blue-50' },
  { icon: '🚽', title: 'Sewage Backup', desc: 'Sewage overflowing into home', color: 'border-red-400 bg-red-50' },
  { icon: '🔥', title: 'Gas Leak', desc: 'Smell of gas — call 000 first, then us', color: 'border-orange-400 bg-orange-50' },
  { icon: '🚿', title: 'No Hot Water', desc: 'Hot water system failure', color: 'border-yellow-400 bg-yellow-50' },
  { icon: '🌊', title: 'Blocked Drain Flooding', desc: 'Drain backup causing internal flooding', color: 'border-teal-400 bg-teal-50' },
  { icon: '⚠️', title: 'Major Leak', desc: 'Uncontrolled water loss, damage risk', color: 'border-purple-400 bg-purple-50' },
]

export default function Emergency() {
  useEffect(() => {
    document.title = '24/7 Emergency Plumbing — FlowRight Plumbing'
  }, [])

  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-red-900 via-red-800 to-red-900 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6 animate-bounce">🚨</div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
            Plumbing Emergency?<br />
            <span className="text-yellow-300">We're Ready Now.</span>
          </h1>
          <p className="text-red-100 text-lg mb-10 max-w-2xl mx-auto">
            Don't wait. Our licensed emergency plumbers are on call 24/7 with a 60-minute response guarantee across Western Sydney.
          </p>
          <a
            href={businessInfo.phoneHref}
            className="inline-flex items-center gap-3 bg-white text-red-700 hover:bg-red-50 font-extrabold text-2xl sm:text-3xl px-10 py-6 rounded-2xl transition-colors shadow-2xl animate-pulse-ring-red"
          >
            📞 {businessInfo.phone}
          </a>
          <p className="mt-5 text-red-200 text-sm">
            Average response time: {businessInfo.avgResponseMinutes} minutes · NSW Licence {businessInfo.licence}
          </p>
        </div>
      </section>

      {/* 60-min guarantee */}
      <section className="py-14 px-4 bg-primary text-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-cta mb-3">The 60-Minute Response Guarantee</h2>
            <p className="text-gray-300 max-w-2xl mx-auto">
              When you call FlowRight with a plumbing emergency, we guarantee a licensed plumber will be at your door within 60 minutes — or we'll discount your callout fee.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="bg-primary-light rounded-xl p-6">
              <div className="text-4xl font-extrabold text-cta">{businessInfo.avgResponseMinutes}</div>
              <div className="text-sm text-gray-300 mt-1">Average arrival time (minutes)</div>
            </div>
            <div className="bg-primary-light rounded-xl p-6">
              <div className="text-4xl font-extrabold text-cta">24/7</div>
              <div className="text-sm text-gray-300 mt-1">Available every day of the year</div>
            </div>
            <div className="bg-primary-light rounded-xl p-6">
              <div className="text-4xl font-extrabold text-cta">{serviceAreas.length}+</div>
              <div className="text-sm text-gray-300 mt-1">Western Sydney suburbs covered</div>
            </div>
          </div>
        </div>
      </section>

      {/* What counts as emergency */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">What Counts as a Plumbing Emergency?</h2>
            <p className="text-gray-600">If any of these apply to you right now, call us immediately.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {emergencyTypes.map(({ icon, title, desc, color }) => (
              <div key={title} className={`border-2 rounded-xl p-5 ${color}`}>
                <div className="text-3xl mb-2">{icon}</div>
                <h3 className="font-bold text-gray-800 mb-1">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <a
              href={businessInfo.phoneHref}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-extrabold px-8 py-4 rounded-xl text-lg transition-colors"
            >
              📞 Call Now — {businessInfo.phone}
            </a>
          </div>
        </div>
      </section>

      {/* What to do while waiting */}
      <section className="py-14 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">What To Do While You Wait</h2>
            <p className="text-gray-600">Follow these steps to minimise damage while our plumber is on the way.</p>
          </div>
          <div className="space-y-4">
            {whatToDoWhileWaiting.map(({ step, title, detail, icon }) => (
              <div key={step} className="flex gap-4 bg-white border border-gray-200 rounded-xl p-5 shadow-sm">
                <div className="flex-shrink-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-extrabold text-sm">
                  {step}
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl">{icon}</span>
                    <h3 className="font-bold text-primary">{title}</h3>
                  </div>
                  <p className="text-gray-600 text-sm">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* After-hours pricing */}
      <section className="py-14 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading">Transparent After-Hours Pricing</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              No hidden fees. These are our fixed callout rates — you'll always know the price before we start work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {emergencyPricing.map(({ label, times, icon, fee, highlight, badge }) => (
              <div
                key={label}
                className={`rounded-2xl p-6 text-center shadow-md relative ${
                  highlight ? 'bg-primary text-white ring-4 ring-cta' : 'bg-white border border-gray-200'
                }`}
              >
                {badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cta text-white text-xs font-bold px-3 py-1 rounded-full">
                    {badge}
                  </span>
                )}
                <div className="text-3xl mb-2">{icon}</div>
                <h3 className={`font-bold text-lg mb-1 ${highlight ? 'text-white' : 'text-primary'}`}>{label}</h3>
                <p className={`text-xs mb-4 ${highlight ? 'text-gray-300' : 'text-gray-500'}`}>{times}</p>
                <div className={`text-4xl font-extrabold ${highlight ? 'text-cta' : 'text-primary'}`}>
                  ${fee}
                </div>
                <p className={`text-xs mt-2 ${highlight ? 'text-gray-400' : 'text-gray-400'}`}>
                  Callout fee · parts additional · GST incl.
                </p>
              </div>
            ))}
          </div>
          <p className="text-center text-gray-500 text-sm mt-6">
            All callout fees include the first 30 minutes on-site. Parts and materials are quoted separately before work begins.
          </p>
        </div>
      </section>

      {/* Emergency service areas */}
      <section className="py-14 px-4 bg-primary text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-extrabold mb-4">Emergency Coverage Across Western Sydney</h2>
          <p className="text-gray-300 mb-8">60-minute response guaranteed to all suburbs listed below.</p>
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {serviceAreas.map(({ suburb, postcode }) => (
              <span key={postcode} className="bg-primary-light text-white px-3 py-1.5 rounded-full text-sm">
                {suburb}
              </span>
            ))}
          </div>
          <p className="text-gray-400 text-sm mb-6">Not on the list? Call us — we often cover surrounding areas too.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={businessInfo.phoneHref} className="btn-cta text-lg text-center">
              📞 {businessInfo.phone}
            </a>
            <Link to="/service-area" className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 border border-white/30 text-white font-semibold px-6 py-3 rounded-lg transition-colors">
              Check Your Postcode
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
