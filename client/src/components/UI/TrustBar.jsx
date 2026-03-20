import { businessInfo } from '../../data/mockData'

const stats = [
  { value: `${businessInfo.responseMinutes} Min`, label: 'Response Guarantee', icon: '⚡' },
  { value: '24/7', label: 'Always Available', icon: '🕐' },
  { value: `${businessInfo.yearsExperience} Yrs`, label: 'Experience', icon: '🏆' },
  { value: `${businessInfo.googleRating}★`, label: 'Google Rating', icon: '⭐' },
]

export default function TrustBar() {
  return (
    <div className="bg-primary text-white py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ value, label, icon }) => (
            <div key={label} className="text-center">
              <div className="text-2xl mb-1">{icon}</div>
              <div className="text-cta font-extrabold text-2xl sm:text-3xl">{value}</div>
              <div className="text-gray-300 text-sm mt-0.5">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
