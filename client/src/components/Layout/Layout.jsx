import { Outlet } from 'react-router-dom'
import EmergencyBanner from './EmergencyBanner'
import Header from './Header'
import Footer from './Footer'
import { businessInfo } from '../../data/mockData'

export default function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <EmergencyBanner />
      <Header />
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>
      <Footer />

      {/* Fixed mobile call button */}
      <a
        href={businessInfo.phoneHref}
        className="fixed bottom-4 right-4 z-50 md:hidden bg-cta text-white font-bold px-5 py-3 rounded-full shadow-lg hover:bg-cta-dark transition-colors flex items-center gap-2 text-sm"
        aria-label={`Call FlowRight Plumbing: ${businessInfo.phone}`}
      >
        📞 <span>{businessInfo.phone}</span>
      </a>
    </div>
  )
}
