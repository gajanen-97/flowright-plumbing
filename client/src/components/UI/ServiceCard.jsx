import { Link } from 'react-router-dom'

export default function ServiceCard({ service }) {
  const { title, icon, description, priceFrom, isFeatured, path } = service

  return (
    <div
      className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 flex flex-col ${
        isFeatured ? 'border-cta' : 'border-primary'
      }`}
    >
      <div className="p-6 flex-1">
        <div className="text-4xl mb-3">{icon}</div>
        <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
        {priceFrom && (
          <p className="mt-3 text-sm font-semibold text-cta">
            From ${priceFrom}
          </p>
        )}
        {isFeatured && (
          <p className="mt-2 text-xs font-bold text-white bg-cta px-2 py-0.5 rounded-full inline-block">
            24/7 Available
          </p>
        )}
      </div>
      <div className="px-6 pb-6">
        <Link
          to={path}
          className="block text-center bg-primary text-white text-sm font-semibold py-2.5 rounded-lg hover:bg-primary-dark transition-colors"
        >
          Learn More →
        </Link>
      </div>
    </div>
  )
}
