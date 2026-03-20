import { Link } from 'react-router-dom'
import { businessInfo } from '../../data/mockData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-primary-dark text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🔧</span>
              <div>
                <span className="text-white font-extrabold text-lg leading-tight block">FlowRight</span>
                <span className="text-cta text-xs font-semibold leading-tight block">PLUMBING</span>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-4">{businessInfo.tagline}</p>
            <div className="flex items-center gap-1 text-cta font-bold text-sm">
              <span>⭐</span>
              <span>{businessInfo.googleRating} Google Rating</span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Contact Us</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href={businessInfo.phoneHref} className="text-cta font-bold text-base hover:text-cta-dark transition-colors">
                  📞 {businessInfo.phone}
                </a>
              </li>
              <li className="text-gray-400">Available 24/7 — We Always Answer</li>
              <li className="mt-3">
                <a href={`mailto:${businessInfo.email}`} className="text-gray-300 hover:text-white transition-colors">
                  ✉️ {businessInfo.email}
                </a>
              </li>
              <li className="text-gray-400 text-xs mt-3">Serving Western Sydney</li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/emergency" className="hover:text-white transition-colors">Emergency Plumbing</Link></li>
              <li><Link to="/services#blocked-drains" className="hover:text-white transition-colors">Blocked Drains</Link></li>
              <li><Link to="/services#hot-water" className="hover:text-white transition-colors">Hot Water Systems</Link></li>
              <li><Link to="/services#gas-fitting" className="hover:text-white transition-colors">Gas Fitting</Link></li>
              <li><Link to="/services#bathroom-renovations" className="hover:text-white transition-colors">Bathroom Renovations</Link></li>
              <li><Link to="/services#general-maintenance" className="hover:text-white transition-colors">General Maintenance</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/service-area" className="hover:text-white transition-colors">Check Your Area</Link></li>
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Get a Quote</Link></li>
            </ul>
            <div className="mt-6 text-xs text-gray-500 space-y-1">
              <p>Licence: {businessInfo.licence}</p>
              <p>ABN: {businessInfo.abn}</p>
            </div>
          </div>
        </div>

        <div className="pipe-divider my-8" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-gray-500">
          <p>© {year} FlowRight Plumbing. All rights reserved.</p>
          <p>NSW Plumbing Licence {businessInfo.licence} | ABN {businessInfo.abn}</p>
        </div>
      </div>
    </footer>
  )
}
