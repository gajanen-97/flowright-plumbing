import { useLocation } from 'react-router-dom'
import { businessInfo } from '../../data/mockData'

export default function EmergencyBanner() {
  const { pathname } = useLocation()
  const isEmergencyPage = pathname === '/emergency'

  if (isEmergencyPage) {
    return (
      <div className="bg-red-600 text-white text-center py-3 px-4">
        <p className="font-bold text-base sm:text-lg animate-pulse">
          🚨 PLUMBING EMERGENCY?{' '}
          <a href={businessInfo.phoneHref} className="underline font-extrabold hover:text-red-200 transition-colors">
            Call {businessInfo.phone}
          </a>{' '}
          — We Answer 24/7
        </p>
      </div>
    )
  }

  return (
    <div className="bg-cta text-white text-center py-2.5 px-4">
      <p className="font-semibold text-sm sm:text-base">
        🔧 PLUMBING EMERGENCY?{' '}
        <a href={businessInfo.phoneHref} className="underline font-bold hover:text-orange-100 transition-colors">
          Call {businessInfo.phone}
        </a>{' '}
        — We Answer 24/7
      </p>
    </div>
  )
}
